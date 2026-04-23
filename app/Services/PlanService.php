<?php

namespace App\Services;

use App\Repositories\Eloquent\PlanRepository;
use App\Models\Plan;
use Illuminate\Support\Facades\Cache;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class PlanService
{
    protected $repository;
    protected $cacheVersionKey = 'plan_cache_v1';

    public function __construct(PlanRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Get the current cache version for atomic invalidation.
     */
    protected function getCacheVersion(): int
    {
        return (int) Cache::get($this->cacheVersionKey, 1);
    }

    /**
     * Increment the cache version to invalidate all current caches globally.
     */
    protected function incrementCacheVersion(): void
    {
        Cache::forever($this->cacheVersionKey, $this->getCacheVersion() + 1);
    }

    /**
     * Get paginated plans with versioned caching.
     */
    public function getPlans(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "plan_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Get all active plans with caching.
     */
    public function getActivePlans(): Collection
    {
        $v = $this->getCacheVersion();
        $cacheKey = "plan_active_v{$v}";

        return Cache::remember($cacheKey, 3600, function () {
            return $this->repository->allActive();
        });
    }

    /**
     * Find a plan by ID.
     */
    public function getPlan(int $id): ?Plan
    {
        return $this->repository->find($id);
    }

    /**
     * Create plan and invalidate cache.
     */
    public function createPlan(array $data): Plan
    {
        return \DB::transaction(function () use ($data) {
            $plan = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $plan;
        });
    }

    /**
     * Update plan and invalidate cache.
     */
    public function updatePlan(int $id, array $data): Plan
    {
        return \DB::transaction(function () use ($id, $data) {
            $plan = $this->repository->find($id);
            if (!$plan) throw new \Exception("Investment tier not found");

            $this->repository->update($plan, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $plan;
        });
    }

    /**
     * Delete plan and invalidate cache.
     */
    public function deletePlan(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $plan = $this->repository->find($id);
            if (!$plan) return false;

            $deleted = $this->repository->delete($plan);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return (bool) $deleted;
        });
    }
}

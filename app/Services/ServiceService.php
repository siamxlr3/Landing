<?php

namespace App\Services;

use App\Repositories\Eloquent\ServiceRepository;
use App\Models\Service;
use Illuminate\Support\Facades\Cache;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ServiceService
{
    protected $repository;
    protected $cacheVersionKey = 'service_cache_v1';

    public function __construct(ServiceRepository $repository)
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
     * Get paginated services with versioned caching.
     */
    public function getServices(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "service_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Get all active services with caching.
     */
    public function getActiveServices(): Collection
    {
        $v = $this->getCacheVersion();
        $cacheKey = "service_active_v{$v}";

        return Cache::remember($cacheKey, 3600, function () {
            return $this->repository->allActive();
        });
    }

    /**
     * Find a service by ID.
     */
    public function getService(int $id): ?Service
    {
        return $this->repository->find($id);
    }

    /**
     * Create service and invalidate cache.
     */
    public function createService(array $data): Service
    {
        return \DB::transaction(function () use ($data) {
            $service = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $service;
        });
    }

    /**
     * Update service and invalidate cache.
     */
    public function updateService(int $id, array $data): Service
    {
        return \DB::transaction(function () use ($id, $data) {
            $service = $this->repository->find($id);
            if (!$service) throw new \Exception("Service not found");

            $this->repository->update($service, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $service;
        });
    }

    /**
     * Delete service and invalidate cache.
     */
    public function deleteService(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $service = $this->repository->find($id);
            if (!$service) return false;

            $deleted = $this->repository->delete($service);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return (bool) $deleted;
        });
    }
}

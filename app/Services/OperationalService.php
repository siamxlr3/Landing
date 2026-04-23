<?php

namespace App\Services;

use App\Repositories\Eloquent\OperationalRepository;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use App\Models\Operational;

class OperationalService
{
    protected $repository;
    protected $cacheTtl = 3600; // Increased TTL as versioning handles invalidation

    public function __construct(OperationalRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Get paginated operationals with caching.
     */
    public function getAllOperationals(array $params)
    {
        $version = $this->getCacheVersion();
        $page = $params['page'] ?? 1;
        $perPage = $params['per_page'] ?? 10;
        $search = $params['search'] ?? null;
        $status = $params['status'] ?? null;
        $cacheKey = "ops_list_v{$version}_p{$page}_pp{$perPage}_s{$search}_st{$status}";

        return Cache::remember($cacheKey, $this->cacheTtl, function () use ($perPage, $search, $status) {
            return $this->repository->paginate($perPage, $search, $status);
        });
    }

    /**
     * Get a specific operational by ID with caching.
     */
    public function getOperational(int $id)
    {
        $version = $this->getCacheVersion();
        $cacheKey = "ops_detail_v{$version}_{$id}";

        return Cache::remember($cacheKey, $this->cacheTtl, function () use ($id) {
            return $this->repository->find($id);
        });
    }

    /**
     * Create an operational with items and invalidate cache.
     */
    public function createOperational(array $data)
    {
        return DB::transaction(function () use ($data) {
            $operational = $this->repository->create([
                'title' => $data['title'],
                'description' => $data['description'] ?? null,
                'status' => $data['status'] ?? 'active',
            ]);

            if (!empty($data['items'])) {
                $this->repository->createItems($operational, $data['items']);
            }

            // Invalidate all caches by incrementing version
            $this->invalidateCache();
            return $operational->load('items');
        });
    }

    /**
     * Update an operational and invalidate cache.
     */
    public function updateOperational(int $id, array $data)
    {
        return DB::transaction(function () use ($id, $data) {
            $operational = $this->repository->find($id);
            if (!$operational) return null;

            $this->repository->update($operational, [
                'title' => $data['title'] ?? $operational->title,
                'description' => $data['description'] ?? $operational->description,
                'status' => $data['status'] ?? $operational->status,
            ]);

            if (isset($data['items'])) {
                $this->repository->syncItems($operational, $data['items']);
            }

            $this->invalidateCache();
            return $operational->load('items');
        });
    }

    /**
     * Delete an operational and invalidate cache.
     */
    public function deleteOperational(int $id)
    {
        $operational = $this->repository->find($id);
        if (!$operational) return false;

        $deleted = $this->repository->delete($operational);
        $this->invalidateCache();
        return $deleted;
    }

    /**
     * Get aggregate statistics for operational intelligence overview.
     */
    public function getOperationalStats(): array
    {
        $version = $this->getCacheVersion();
        return Cache::remember("ops_stats_v{$version}", $this->cacheTtl, function () {
            return $this->repository->getStats();
        });
    }

    protected function invalidateCache(): void
    {
        Cache::increment('ops_cache_version');
    }

    protected function getCacheVersion(): int
    {
        return (int) Cache::get('ops_cache_version', 1);
    }
}

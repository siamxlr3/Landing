<?php

namespace App\Services;

use App\Repositories\Eloquent\AboutRepository;
use App\Models\About;
use Illuminate\Support\Facades\Cache;
use Illuminate\Pagination\LengthAwarePaginator;

class AboutService
{
    protected $repository;
    protected $cacheVersionKey = 'about_cache_v1';

    public function __construct(AboutRepository $repository)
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
     * Get paginated about records with versioned caching.
     */
    public function getAbouts(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "about_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Get the latest active about record with caching.
     */
    public function getActiveAbout(): ?About
    {
        $v = $this->getCacheVersion();
        $cacheKey = "about_active_v{$v}";

        return Cache::remember($cacheKey, 3600, function () {
            return $this->repository->latestActive();
        });
    }

    /**
     * Find a record by ID.
     */
    public function getAbout(int $id): ?About
    {
        return $this->repository->find($id);
    }

    /**
     * Create record and invalidate cache.
     */
    public function createAbout(array $data): About
    {
        return \DB::transaction(function () use ($data) {
            $about = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $about;
        });
    }

    /**
     * Update record and invalidate cache.
     */
    public function updateAbout(int $id, array $data): About
    {
        return \DB::transaction(function () use ($id, $data) {
            $about = $this->repository->find($id);
            if (!$about) throw new \Exception("About record not found");

            $this->repository->update($about, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $about;
        });
    }

    /**
     * Delete record and invalidate cache.
     */
    public function deleteAbout(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $about = $this->repository->find($id);
            if (!$about) return false;

            $deleted = $this->repository->delete($about);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return (bool) $deleted;
        });
    }
}

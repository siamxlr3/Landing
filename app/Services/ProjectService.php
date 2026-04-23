<?php

namespace App\Services;

use App\Repositories\Eloquent\ProjectRepository;
use App\Models\Project;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Pagination\LengthAwarePaginator;

class ProjectService
{
    protected $repository;
    protected $cacheVersionKey = 'project_cache_v2';

    public function __construct(ProjectRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Get the current cache version to ensure driver-agnostic atomic invalidation.
     */
    protected function getCacheVersion(): int
    {
        return (int) Cache::get($this->cacheVersionKey, 1);
    }

    /**
     * Increment the cache version to invalidate all current project caches globally.
     */
    protected function incrementCacheVersion(): void
    {
        Cache::increment($this->cacheVersionKey);
    }

    /**
     * Get paginated projects with versioned caching.
     */
    public function getProjects(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $page = $params['page'] ?? 1;
        $perPage = $params['per_page'] ?? 10;
        $search = $params['search'] ?? '';
        $status = $params['status'] ?? '';
        
        $cacheKey = "projects_list_v{$v}_p{$page}_s{$perPage}_q{$search}_st{$status}";

        return Cache::remember($cacheKey, 3600, function () use ($perPage, $search, $status) {
            return $this->repository->paginate($perPage, $search, $status);
        });
    }

    /**
     * Get a single project by ID with caching.
     */
    public function getProject(int $id): ?Project
    {
        return Cache::remember("project_detail_{$id}", 3600, function () use ($id) {
            return $this->repository->find($id);
        });
    }

    /**
     * Create a new project with image handling and cache invalidation.
     */
    public function createProject(array $data): Project
    {
        return \DB::transaction(function () use ($data) {
            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                $data['image'] = $data['image']->store('project', 'public');
            }

            $project = $this->repository->create($data);
            $this->incrementCacheVersion();
            
            return $project;
        });
    }

    /**
     * Update project with image handling and cache invalidation.
     */
    public function updateProject(int $id, array $data): Project
    {
        return \DB::transaction(function () use ($id, $data) {
            $project = $this->repository->find($id);
            if (!$project) throw new \Exception("Project not found");

            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                // Delete old image
                if ($project->image && !filter_var($project->image, FILTER_VALIDATE_URL)) {
                    Storage::disk('public')->delete($project->image);
                }
                $data['image'] = $data['image']->store('project', 'public');
            } else {
                unset($data['image']);
            }

            $this->repository->update($project, $data);
            
            // Invalidate specific item cache and global list version
            Cache::forget("project_detail_{$id}");
            $this->incrementCacheVersion();
            
            return $project;
        });
    }

    /**
     * Delete project and its associated image.
     */
    public function deleteProject(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $project = $this->repository->find($id);
            if (!$project) return false;

            // Note: We keep the image if using SoftDeletes, 
            // or delete it here if hard deleting. 
            // For production, we usually keep it or delete via a background job.
            
            $deleted = $this->repository->delete($project);
            
            Cache::forget("project_detail_{$id}");
            $this->incrementCacheVersion();
            
            return (bool) $deleted;
        });
    }
}

<?php

namespace App\Repositories\Eloquent;

use App\Models\Project;
use Illuminate\Pagination\LengthAwarePaginator;

class ProjectRepository
{
    /**
     * Get a paginated list of projects.
     *
     * @param int $perPage
     * @param string|null $search
     * @param string|null $status
     * @return LengthAwarePaginator
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Project::query();

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->select(['id', 'title', 'name', 'description', 'efficiency', 'objective', 'image', 'status', 'created_at'])
                     ->latest()
                     ->paginate(min($perPage, 100));
    }
    
    public function allActive()
    {
        return Project::where('status', 'active')->latest()->get();
    }

    /**
     * Find a single project by ID.
     *
     * @param int $id
     * @return Project|null
     */
    public function find(int $id): ?Project
    {
        return Project::find($id);
    }

    /**
     * Create a new project record.
     *
     * @param array $data
     * @return Project
     */
    public function create(array $data): Project
    {
        return Project::create($data);
    }

    /**
     * Update an project record.
     *
     * @param Project $project
     * @param array $data
     * @return bool
     */
    public function update(Project $project, array $data): bool
    {
        return $project->update($data);
    }

    /**
     * Delete an project record.
     *
     * @param Project $project
     * @return bool|null
     */
    public function delete(Project $project): ?bool
    {
        return $project->delete();
    }
}

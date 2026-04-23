<?php

namespace App\Repositories\Eloquent;

use App\Models\Service;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ServiceRepository
{
    /**
     * Get a paginated list of services.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Service::query();

        if ($search) {
            $query->whereRaw("MATCH(name) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Get all active services.
     */
    public function allActive(): Collection
    {
        return Service::where('status', 'active')
                      ->orderBy('created_at', 'asc')
                      ->limit(20) // Safety limit for landing page performance
                      ->get();
    }

    /**
     * Find a record by ID.
     */
    public function find(int $id): ?Service
    {
        return Service::find($id);
    }

    /**
     * Create a new service.
     */
    public function create(array $data): Service
    {
        return Service::create($data);
    }

    /**
     * Update a service.
     */
    public function update(Service $service, array $data): bool
    {
        return $service->update($data);
    }

    /**
     * Delete a service.
     */
    public function delete(Service $service): ?bool
    {
        return $service->delete();
    }
}

<?php

namespace App\Repositories\Eloquent;

use App\Models\About;
use Illuminate\Pagination\LengthAwarePaginator;

class AboutRepository
{
    /**
     * Get a paginated list of about records.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = About::query();

        if ($search) {
            $query->whereRaw("MATCH(title) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Find a single record by ID.
     */
    public function find(int $id): ?About
    {
        return About::find($id);
    }

    /**
     * Create a new record.
     */
    public function create(array $data): About
    {
        return About::create($data);
    }

    /**
     * Update a record.
     */
    public function update(About $about, array $data): bool
    {
        return $about->update($data);
    }

    /**
     * Delete a record.
     */
    public function delete(About $about): ?bool
    {
        return $about->delete();
    }

    /**
     * Get the latest active record.
     */
    public function latestActive(): ?About
    {
        return About::where('status', 'active')->orderBy('created_at', 'desc')->first();
    }
}

<?php

namespace App\Repositories\Eloquent;

use App\Models\Client;
use Illuminate\Pagination\LengthAwarePaginator;

class ClientRepository
{
    /**
     * Get a paginated list of clients.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Client::query();

        if ($search) {
            // Using FullText search for production scale
            $query->whereRaw("MATCH(name) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->select(['id', 'name', 'image', 'status', 'created_at'])
                     ->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Find a single client by ID.
     */
    public function find(int $id): ?Client
    {
        return Client::find($id);
    }

    /**
     * Create a new client record.
     */
    public function create(array $data): Client
    {
        return Client::create($data);
    }

    /**
     * Update a client record.
     */
    public function update(Client $client, array $data): bool
    {
        return $client->update($data);
    }

    /**
     * Delete a client record.
     */
    public function delete(Client $client): ?bool
    {
        return $client->delete();
    }
}

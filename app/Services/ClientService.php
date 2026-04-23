<?php

namespace App\Services;

use App\Repositories\Eloquent\ClientRepository;
use App\Models\Client;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Pagination\LengthAwarePaginator;

class ClientService
{
    protected $repository;
    protected $cacheVersionKey = 'client_cache_v1';

    public function __construct(ClientRepository $repository)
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
     * Increment the cache version to invalidate all current caches globally.
     */
    protected function incrementCacheVersion(): void
    {
        Cache::forever($this->cacheVersionKey, $this->getCacheVersion() + 1);
    }

    /**
     * Get paginated clients with versioned caching.
     */
    public function getClients(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "client_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Find a client by ID.
     */
    public function getClient(int $id): ?Client
    {
        return $this->repository->find($id);
    }

    /**
     * Create client with logo handling and cache invalidation.
     */
    public function createClient(array $data): Client
    {
        return \DB::transaction(function () use ($data) {
            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                $data['image'] = $data['image']->store('client', 'public');
            }

            $client = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $client;
        });
    }

    /**
     * Update client with logo handling and cache invalidation.
     */
    public function updateClient(int $id, array $data): Client
    {
        return \DB::transaction(function () use ($id, $data) {
            $client = $this->repository->find($id);
            if (!$client) throw new \Exception("Client not found");

            $oldImage = $client->image;

            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                $data['image'] = $data['image']->store('client', 'public');
                
                \DB::afterCommit(function () use ($oldImage) {
                    if ($oldImage && !filter_var($oldImage, FILTER_VALIDATE_URL)) {
                        \Storage::disk('public')->delete($oldImage);
                    }
                });
            } else {
                unset($data['image']);
            }

            $this->repository->update($client, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $client;
        });
    }

    /**
     * Delete client and its logo.
     */
    public function deleteClient(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $client = $this->repository->find($id);
            if (!$client) return false;

            $imagePath = $client->image;
            $deleted = $this->repository->delete($client);
            
            \DB::afterCommit(function () use ($imagePath) {
                if ($imagePath && !filter_var($imagePath, FILTER_VALIDATE_URL)) {
                    \Storage::disk('public')->delete($imagePath);
                }
                $this->incrementCacheVersion();
            });

            return (bool) $deleted;
        });
    }
}

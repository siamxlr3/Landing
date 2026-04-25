<?php

namespace App\Services;

use App\Repositories\Eloquent\ContactRepository;
use App\Models\Contact;
use Illuminate\Support\Facades\Cache;
use Illuminate\Pagination\LengthAwarePaginator;

class ContactService
{
    protected $repository;
    protected $cacheVersionKey = 'contact_cache_v1';

    public function __construct(ContactRepository $repository)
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
     * Get paginated contacts with versioned caching.
     */
    public function getContacts(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "contact_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Get active contact info with caching.
     */
    public function getActiveContact(): ?Contact
    {
        $v = $this->getCacheVersion();
        $cacheKey = "contact_active_v{$v}";

        return Cache::remember($cacheKey, 3600, function () {
            return Contact::where('status', 'active')->first();
        });
    }

    /**
     * Find a contact by ID.
     */
    public function getContact(int $id): ?Contact
    {
        return $this->repository->find($id);
    }

    /**
     * Create contact and invalidate cache.
     */
    public function createContact(array $data): Contact
    {
        return \DB::transaction(function () use ($data) {
            $contact = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $contact;
        });
    }

    /**
     * Update contact and invalidate cache.
     */
    public function updateContact(int $id, array $data): Contact
    {
        return \DB::transaction(function () use ($id, $data) {
            $contact = $this->repository->find($id);
            if (!$contact) throw new \Exception("Contact not found");

            $this->repository->update($contact, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $contact;
        });
    }

    /**
     * Delete contact and invalidate cache.
     */
    public function deleteContact(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $contact = $this->repository->find($id);
            if (!$contact) return false;

            $deleted = $this->repository->delete($contact);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return (bool) $deleted;
        });
    }
}

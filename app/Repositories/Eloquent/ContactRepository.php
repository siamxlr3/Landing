<?php

namespace App\Repositories\Eloquent;

use App\Models\Contact;
use Illuminate\Pagination\LengthAwarePaginator;

class ContactRepository
{
    /**
     * Get a paginated list of contacts.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Contact::query();

        if ($search) {
            $query->whereRaw("MATCH(office_name, country) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Find a single contact by ID.
     */
    public function find(int $id): ?Contact
    {
        return Contact::find($id);
    }

    /**
     * Create a new contact record.
     */
    public function create(array $data): Contact
    {
        return Contact::create($data);
    }

    /**
     * Update a contact record.
     */
    public function update(Contact $contact, array $data): bool
    {
        return $contact->update($data);
    }

    /**
     * Delete a contact record.
     */
    public function delete(Contact $contact): ?bool
    {
        return $contact->delete();
    }
}

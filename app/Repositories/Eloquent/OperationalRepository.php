<?php

namespace App\Repositories\Eloquent;

use App\Models\Operational;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class OperationalRepository
{
    /**
     * Get a paginated list of operationals with items.
     *
     * @param int $perPage
     * @param string|null $search
     * @param string|null $status
     * @return LengthAwarePaginator
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $perPage = min($perPage, 100); // Cap perPage for performance
        $query = Operational::query()->with('items');

        if ($search) {
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->select(['id', 'title', 'description', 'status', 'created_at', 'updated_at'])
                     ->orderBy('updated_at', 'desc')
                     ->paginate($perPage);
    }

    /**
     * Find a single operational by ID with items.
     *
     * @param int $id
     * @return Operational|null
     */
    public function find(int $id): ?Operational
    {
        return Operational::with('items')->find($id);
    }

    /**
     * Create a new operational record.
     *
     * @param array $data
     * @return Operational
     */
    public function create(array $data): Operational
    {
        return Operational::create($data);
    }

    /**
     * Create multiple items for an operational.
     *
     * @param Operational $operational
     * @param array $items
     * @return void
     */
    public function createItems(Operational $operational, array $items): void
    {
        $operational->items()->createMany($items);
    }

    /**
     * Update an operational record.
     *
     * @param Operational $operational
     * @param array $data
     * @return bool
     */
    public function update(Operational $operational, array $data): bool
    {
        return $operational->update($data);
    }

    /**
     * Sync items for an operational (delete and recreate for simplicity in this module)
     *
     * @param Operational $operational
     * @param array $items
     * @return void
     */
    public function syncItems(Operational $operational, array $items): void
    {
        $existingIds = $operational->items()->pluck('id')->toArray();
        $newItems = [];
        $keepIds = [];

        foreach ($items as $item) {
            if (isset($item['id']) && in_array($item['id'], $existingIds)) {
                $operational->items()->where('id', $item['id'])->update([
                    'name' => $item['name'],
                    'quantity' => $item['quantity'],
                ]);
                $keepIds[] = $item['id'];
            } else {
                $newItems[] = $item;
            }
        }

        // Delete removed items
        $operational->items()->whereNotIn('id', $keepIds)->delete();

        // Create new items
        if (!empty($newItems)) {
            $this->createItems($operational, $newItems);
        }
    }

    /**
     * Delete an operational record.
     *
     * @param Operational $operational
     * @return bool|null
     */
    public function delete(Operational $operational): ?bool
    {
        return $operational->delete();
    }

    /**
     * Get aggregate statistics for operational nodes.
     *
     * @return array
     */
    public function getStats(): array
    {
        $stats = Operational::selectRaw("
            COUNT(*) as total,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
            SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) as archived
        ")->first();

        return [
            'total'    => (int) ($stats->total ?? 0),
            'active'   => (int) ($stats->active ?? 0),
            'archived' => (int) ($stats->archived ?? 0),
        ];
    }
}

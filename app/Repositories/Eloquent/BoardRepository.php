<?php

namespace App\Repositories\Eloquent;

use App\Models\Board;
use Illuminate\Pagination\LengthAwarePaginator;

class BoardRepository
{
    /**
     * Get a paginated list of board members.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Board::query();

        if ($search) {
            $query->whereRaw("MATCH(name, designation, description) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        // Performance: Select only required columns and use indexing for fast retrieval
        return $query->select(['id', 'name', 'designation', 'description', 'primary_focus', 'image', 'status', 'created_at'])
                     ->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Find a single member by ID.
     */
    public function find(int $id): ?Board
    {
        return Board::find($id);
    }

    /**
     * Create a new member record.
     */
    public function create(array $data): Board
    {
        return Board::create($data);
    }

    /**
     * Update a member record.
     */
    public function update(Board $board, array $data): bool
    {
        return $board->update($data);
    }

    /**
     * Delete a member record.
     */
    public function delete(Board $board): ?bool
    {
        return $board->delete();
    }
}

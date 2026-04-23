<?php

namespace App\Repositories\Eloquent;

use App\Models\Plan;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class PlanRepository
{
    /**
     * Get a paginated list of plans.
     */
    public function paginate(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Plan::query();

        if ($search) {
            $query->whereRaw("MATCH(title) AGAINST(? IN BOOLEAN MODE)", [$search . '*']);
        }

        if ($status) {
            $query->where('status', $status);
        }

        return $query->orderBy('order_num', 'asc')
                     ->orderBy('created_at', 'desc')
                     ->paginate(min($perPage, 50));
    }

    /**
     * Get all active plans for public display.
     */
    public function allActive(): Collection
    {
        return Plan::where('status', 'active')
                   ->orderBy('order_num', 'asc')
                   ->limit(20) // Safety limit for landing page performance
                   ->get();
    }

    /**
     * Find a record by ID.
     */
    public function find(int $id): ?Plan
    {
        return Plan::find($id);
    }

    /**
     * Create a new plan.
     */
    public function create(array $data): Plan
    {
        return Plan::create($data);
    }

    /**
     * Update a plan.
     */
    public function update(Plan $plan, array $data): bool
    {
        return $plan->update($data);
    }

    /**
     * Delete a plan.
     */
    public function delete(Plan $plan): ?bool
    {
        return $plan->delete();
    }
}

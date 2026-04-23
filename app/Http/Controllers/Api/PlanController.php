<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\PlanRequest;
use App\Http\Resources\PlanResource;
use App\Services\PlanService;
use Illuminate\Http\Request;

use App\Models\Plan;

class PlanController extends Controller
{
    protected $service;

    public function __construct(PlanService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $plans = $this->service->getPlans($request->all());

        return PlanResource::collection($plans)->additional([
            'success' => true,
            'message' => 'Investment tiers retrieved successfully'
        ]);
    }

    public function store(PlanRequest $request)
    {
        $plan = $this->service->createPlan($request->validated());

        return (new PlanResource($plan))->additional([
            'success' => true,
            'message' => 'New investment tier established'
        ]);
    }

    public function show(Plan $plan)
    {
        return (new PlanResource($plan))->additional([
            'success' => true,
            'message' => 'Node data retrieved'
        ]);
    }

    public function update(PlanRequest $request, Plan $plan)
    {
        $plan = $this->service->updatePlan($plan->id, $request->validated());

        return (new PlanResource($plan))->additional([
            'success' => true,
            'message' => 'Investment tier recalibrated'
        ]);
    }

    public function destroy(Plan $plan)
    {
        $this->service->deletePlan($plan->id);

        return response()->json([
            'success' => true,
            'message' => 'Tier expunged from primary registry'
        ]);
    }

    /**
     * Get all active plans for public pricing synchronization.
     */
    public function getActive()
    {
        $plans = $this->service->getActivePlans();

        return PlanResource::collection($plans)->additional([
            'success' => true,
            'message' => 'Active investment tiers synchronized'
        ]);
    }
}

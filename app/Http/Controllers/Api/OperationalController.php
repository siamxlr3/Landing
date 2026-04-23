<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\OperationalStoreRequest;
use App\Http\Requests\OperationalUpdateRequest;
use App\Http\Resources\OperationalResource;
use App\Services\OperationalService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OperationalController extends Controller
{
    protected $service;

    public function __construct(OperationalService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $operationals = $this->service->getAllOperationals($request->all());
        
        return response()->json([
            'success' => true,
            'message' => 'Operationals retrieved successfully',
            'data' => OperationalResource::collection($operationals)->resolve(),
            'meta' => [
                'current_page' => $operationals->currentPage(),
                'last_page' => $operationals->lastPage(),
                'per_page' => $operationals->perPage(),
                'total' => $operationals->total(),
            ]
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(OperationalStoreRequest $request): JsonResponse
    {
        $operational = $this->service->createOperational($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Operational created successfully',
            'data' => new OperationalResource($operational)
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): JsonResponse
    {
        $operational = $this->service->getOperational($id);

        if (!$operational) {
            return response()->json([
                'success' => false,
                'message' => 'Operational not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Operational retrieved successfully',
            'data' => new OperationalResource($operational)
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(OperationalUpdateRequest $request, int $id): JsonResponse
    {
        $operational = $this->service->updateOperational($id, $request->validated());

        if (!$operational) {
            return response()->json([
                'success' => false,
                'message' => 'Operational not found or update failed'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Operational updated successfully',
            'data' => new OperationalResource($operational)
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id): JsonResponse
    {
        $deleted = $this->service->deleteOperational($id);

        if (!$deleted) {
            return response()->json([
                'success' => false,
                'message' => 'Operational not found or deletion failed'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Operational deleted successfully'
        ], 200);
    }

    /**
     * Get aggregate statistics for operational nodes.
     */
    public function getStats(): JsonResponse
    {
        $stats = $this->service->getOperationalStats();

        return response()->json([
            'success' => true,
            'message' => 'Operational stats retrieved',
            'data' => $stats,
        ], 200);
    }
}

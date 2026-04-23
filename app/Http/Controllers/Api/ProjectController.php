<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Services\ProjectService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProjectController extends Controller
{
    protected $service;

    public function __construct(ProjectService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of projects.
     */
    public function index(Request $request): JsonResponse
    {
        $projects = $this->service->getProjects($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Projects retrieved successfully',
            'data' => ProjectResource::collection($projects)->resolve(),
            'meta' => [
                'current_page' => $projects->currentPage(),
                'last_page' => $projects->lastPage(),
                'per_page' => $projects->perPage(),
                'total' => $projects->total(),
            ]
        ]);
    }

    /**
     * Store a newly created project.
     */
    public function store(ProjectRequest $request): JsonResponse
    {
        $project = $this->service->createProject($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Project initialized successfully',
            'data' => new ProjectResource($project)
        ], 201);
    }

    /**
     * Display the specified project.
     */
    public function show(int $id): JsonResponse
    {
        $project = $this->service->getProject($id);

        if (!$project) {
            return response()->json([
                'success' => false,
                'message' => 'Project archive not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Project archive retrieved',
            'data' => new ProjectResource($project)
        ]);
    }

    /**
     * Update the specified project.
     */
    public function update(ProjectRequest $request, int $id): JsonResponse
    {
        try {
            $project = $this->service->updateProject($id, $request->validated());

            return response()->json([
                'success' => true,
                'message' => 'Project record updated',
                'data' => new ProjectResource($project)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update project: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified project from storage.
     */
    public function destroy(int $id): JsonResponse
    {
        $deleted = $this->service->deleteProject($id);

        if (!$deleted) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to decommission project'
            ], 500);
        }

        return response()->json([
            'success' => true,
            'message' => 'Project decommissioned successfully'
        ]);
    }
}

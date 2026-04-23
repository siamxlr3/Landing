<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BoardRequest;
use App\Http\Resources\BoardResource;
use App\Services\BoardService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

use App\Models\Board;

class BoardController extends Controller
{
    protected $service;

    public function __construct(BoardService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of board members.
     */
    public function index(Request $request): \Illuminate\Http\Resources\Json\AnonymousResourceCollection
    {
        $boards = $this->service->getBoards($request->all());

        return BoardResource::collection($boards)->additional([
            'success' => true,
            'message' => 'Board members retrieved successfully'
        ]);
    }

    /**
     * Store a newly created member.
     */
    public function store(BoardRequest $request): JsonResponse
    {
        $board = $this->service->createMember($request->validated());

        return (new BoardResource($board))->additional([
            'success' => true,
            'message' => 'Executive profile initialized successfully'
        ])->response()->setStatusCode(201);
    }

    /**
     * Display the specified member.
     */
    public function show(Board $board): JsonResponse
    {
        return (new BoardResource($board))->additional([
            'success' => true,
            'message' => 'Executive profile retrieved'
        ])->response();
    }

    /**
     * Update the specified member.
     */
    public function update(BoardRequest $request, Board $board): JsonResponse
    {
        $updatedBoard = $this->service->updateMember($board->id, $request->validated());

        return (new BoardResource($updatedBoard))->additional([
            'success' => true,
            'message' => 'Executive profile updated'
        ])->response();
    }

    /**
     * Remove the specified member from storage.
     */
    public function destroy(Board $board): JsonResponse
    {
        $this->service->deleteMember($board->id);

        return response()->json([
            'success' => true,
            'message' => 'Executive profile decommissioned successfully'
        ]);
    }
}

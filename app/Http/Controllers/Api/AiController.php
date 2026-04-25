<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AiChatRequest;
use App\Http\Resources\AiChatResource;
use App\Services\AiService;
use Illuminate\Http\Request;

class AiController extends Controller
{
    protected $service;

    public function __construct(AiService $service)
    {
        $this->service = $service;
    }

    /**
     * Handle incoming AI message request.
     */
    public function ask(AiChatRequest $request)
    {
        $response = $this->service->ask(
            $request->message,
            $request->session_id,
            $request->context
        );

        return response()->json([
            'success' => true,
            'message' => 'Intelligence response generated',
            'data' => [
                'response' => $response
            ]
        ]);
    }

    /**
     * Get history for a session.
     */
    public function history(Request $request)
    {
        $sessionId = $request->query('session_id');
        if (!$sessionId) {
            return response()->json(['success' => false, 'message' => 'Session ID required'], 400);
        }

        $history = $this->service->getHistory($sessionId);

        return AiChatResource::collection($history)->additional([
            'success' => true,
            'message' => 'History synchronized'
        ]);
    }

    /**
     * Clear history.
     */
    public function reset(Request $request)
    {
        $sessionId = $request->session_id;
        $this->service->reset($sessionId);

        return response()->json([
            'success' => true,
            'message' => 'Conversation stack cleared'
        ]);
    }
}

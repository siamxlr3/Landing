<?php

namespace App\Repositories\Eloquent;

use App\Models\AiChat;
use Illuminate\Support\Collection;

class AiRepository
{
    /**
     * Get chat history for a specific session.
     */
    public function getHistory(string $sessionId): Collection
    {
        return AiChat::forSession($sessionId)->get(['user_message', 'ai_response', 'created_at']);
    }

    /**
     * Store a new AI interaction.
     */
    public function create(array $data): AiChat
    {
        return AiChat::create($data);
    }

    /**
     * Clear history for a session.
     */
    public function clearHistory(string $sessionId): void
    {
        AiChat::where('session_id', $sessionId)->delete();
    }
}

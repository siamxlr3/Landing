<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AiChat extends Model
{
    use HasFactory;

    protected $fillable = [
        'session_id',
        'user_message',
        'ai_response',
        'context',
    ];

    /**
     * Scope for session-based history retrieval.
     */
    public function scopeForSession($query, string $sessionId)
    {
        return $query->where('session_id', $sessionId)->orderBy('created_at', 'asc');
    }

    /**
     * Scope for context-aware history.
     */
    public function scopeForContext($query, string $context)
    {
        return $query->where('context', $context);
    }
}

<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AiChatResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'user_message' => $this->user_message,
            'ai_response' => $this->ai_response,
            'timestamp' => $this->created_at->toISOString(),
        ];
    }
}

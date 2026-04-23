<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PlanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'features' => 'required|array',
            'monthly_price' => 'required|numeric|min:0',
            'yearly_price' => 'required|numeric|min:0',
            'popular' => 'nullable|boolean',
            'color' => 'nullable|string|max:255',
            'order_num' => 'nullable|integer',
            'status' => 'nullable|in:active,archived',
        ];
    }
}

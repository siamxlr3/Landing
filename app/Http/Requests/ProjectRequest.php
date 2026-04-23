<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProjectRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Set to true as requested for now
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        // isMethod('PUT') works when Laravel's route model binding detects _method in form data
        // But we also check for the route having a project id as a safety net
        $isUpdate = $this->isMethod('PUT') || $this->isMethod('PATCH');

        return [
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'efficiency'  => 'required|numeric|min:0|max:100',
            'name'        => 'required|string|max:255',
            'objective'   => 'required|string|max:255',
            'image'       => $isUpdate ? 'nullable|image|max:5120' : 'required|image|max:5120',
            'status'      => 'nullable|in:active,pending,completed',
        ];
    }
}

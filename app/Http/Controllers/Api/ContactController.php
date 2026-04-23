<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Http\Resources\ContactResource;
use App\Services\ContactService;
use Illuminate\Http\Request;

use App\Models\Contact;

class ContactController extends Controller
{
    protected $service;

    public function __construct(ContactService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $contacts = $this->service->getContacts($request->all());

        return ContactResource::collection($contacts)->additional([
            'success' => true,
            'message' => 'Transmission registry retrieved successfully'
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ContactRequest $request)
    {
        $contact = $this->service->createContact($request->validated());

        return (new ContactResource($contact))->additional([
            'success' => true,
            'message' => 'Direct link established successfully'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Contact $contact)
    {
        return (new ContactResource($contact))->additional([
            'success' => true,
            'message' => 'Node data retrieved'
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ContactRequest $request, Contact $contact)
    {
        $contact = $this->service->updateContact($contact->id, $request->validated());

        return (new ContactResource($contact))->additional([
            'success' => true,
            'message' => 'Transmission coordinates updated'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Contact $contact)
    {
        $this->service->deleteContact($contact->id);

        return response()->json([
            'success' => true,
            'message' => 'Link severed from global registry'
        ]);
    }
}

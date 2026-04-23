<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ClientRequest;
use App\Http\Resources\ClientResource;
use App\Services\ClientService;
use Illuminate\Http\Request;

use App\Models\Client;

class ClientController extends Controller
{
    protected $service;

    public function __construct(ClientService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $clients = $this->service->getClients($request->all());

        return ClientResource::collection($clients)->additional([
            'success' => true,
            'message' => 'Clients retrieved successfully'
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ClientRequest $request)
    {
        $client = $this->service->createClient($request->validated());

        return (new ClientResource($client))->additional([
            'success' => true,
            'message' => 'Client initialized successfully'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Client $client)
    {
        return (new ClientResource($client))->additional([
            'success' => true,
            'message' => 'Client data retrieved'
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ClientRequest $request, Client $client)
    {
        $client = $this->service->updateClient($client->id, $request->validated());

        return (new ClientResource($client))->additional([
            'success' => true,
            'message' => 'Client profile updated'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Client $client)
    {
        $this->service->deleteClient($client->id);

        return response()->json([
            'success' => true,
            'message' => 'Client node removed from global registry'
        ]);
    }
}

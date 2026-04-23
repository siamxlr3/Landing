<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ServiceRequest;
use App\Http\Resources\ServiceResource;
use App\Services\ServiceService;
use Illuminate\Http\Request;

use App\Models\Service;

class ServiceController extends Controller
{
    protected $service;

    public function __construct(ServiceService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $services = $this->service->getServices($request->all());

        return ServiceResource::collection($services)->additional([
            'success' => true,
            'message' => 'Service portfolio retrieved successfully'
        ]);
    }

    public function store(ServiceRequest $request)
    {
        $service = $this->service->createService($request->validated());

        return (new ServiceResource($service))->additional([
            'success' => true,
            'message' => 'New capability indexed'
        ]);
    }

    public function show(Service $service)
    {
        return (new ServiceResource($service))->additional([
            'success' => true,
            'message' => 'Capability data retrieved'
        ]);
    }

    public function update(ServiceRequest $request, Service $service)
    {
        $service = $this->service->updateService($service->id, $request->validated());

        return (new ServiceResource($service))->additional([
            'success' => true,
            'message' => 'Capability updated successfully'
        ]);
    }

    public function destroy(Service $service)
    {
        $this->service->deleteService($service->id);

        return response()->json([
            'success' => true,
            'message' => 'Capability expunged from portfolio'
        ]);
    }

    /**
     * Get all active services for landing page display.
     */
    public function getActive()
    {
        $services = $this->service->getActiveServices();

        return ServiceResource::collection($services)->additional([
            'success' => true,
            'message' => 'Active capabilities synchronized'
        ]);
    }
}

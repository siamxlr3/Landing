<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AboutRequest;
use App\Http\Resources\AboutResource;
use App\Services\AboutService;
use Illuminate\Http\Request;

use App\Models\About;

class AboutController extends Controller
{
    protected $service;

    public function __construct(AboutService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $abouts = $this->service->getAbouts($request->all());

        return AboutResource::collection($abouts)->additional([
            'success' => true,
            'message' => 'Corporate architecture records retrieved successfully'
        ]);
    }

    public function store(AboutRequest $request)
    {
        $about = $this->service->createAbout($request->validated());

        return (new AboutResource($about))->additional([
            'success' => true,
            'message' => 'New excellence narrative established'
        ]);
    }

    public function show(About $about)
    {
        return (new AboutResource($about))->additional([
            'success' => true,
            'message' => 'Node data retrieved'
        ]);
    }

    public function update(AboutRequest $request, About $about)
    {
        $about = $this->service->updateAbout($about->id, $request->validated());

        return (new AboutResource($about))->additional([
            'success' => true,
            'message' => 'Narrative updated successfully'
        ]);
    }

    public function destroy(About $about)
    {
        $this->service->deleteAbout($about->id);

        return response()->json([
            'success' => true,
            'message' => 'Record expunged from primary registry'
        ]);
    }

    /**
     * Get the latest active about record for public display.
     */
    public function getActive()
    {
        $about = $this->service->getActiveAbout();

        if (!$about) {
            return response()->json([
                'success' => false,
                'message' => 'No active architecture found'
            ], 404);
        }

        return (new AboutResource($about))->additional([
            'success' => true,
            'message' => 'Active architecture synchronized'
        ]);
    }
}

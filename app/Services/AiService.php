<?php

namespace App\Services;

use App\Repositories\Eloquent\AiRepository;
use App\Services\ServiceService;
use App\Services\AboutService;
use App\Services\ProjectService;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class AiService
{
    protected $repository;
    protected $serviceService;
    protected $aboutService;
    protected $projectService;
    protected $planService;
    protected $contactService;
    protected $apiKey;
    protected $model = 'gemini-2.5-flash-lite';

    public function __construct(
        AiRepository $repository,
        ServiceService $serviceService,
        AboutService $aboutService,
        ProjectService $projectService,
        \App\Services\PlanService $planService,
        \App\Services\ContactService $contactService
    ) {
        $this->repository = $repository;
        $this->serviceService = $serviceService;
        $this->aboutService = $aboutService;
        $this->projectService = $projectService;
        $this->planService = $planService;
        $this->contactService = $contactService;
        $this->apiKey = env('GEMINI_API_KEY');
    }

    /**
     * Get response from Gemini AI.
     */
    public function ask(string $message, string $sessionId, ?string $context = null)
    {
        // 1. Check Redis Cache for repeated questions
        $cacheKey = "ai_resp_" . md5($message . $context);
        $cachedResponse = Cache::get($cacheKey);
        
        if ($cachedResponse) {
            $this->repository->create([
                'session_id' => $sessionId,
                'user_message' => $message,
                'ai_response' => $cachedResponse,
                'context' => $context
            ]);
            return $cachedResponse;
        }

        // 2. Prepare context-aware prompt
        $history = $this->repository->getHistory($sessionId);
        $prompt = $this->buildPrompt($message, $history, $context);
        
        // Hard Limit: Truncate prompt if extremely long to avoid token overflow
        if (strlen($prompt) > 12000) {
            $prompt = substr($prompt, 0, 12000) . "... [Content truncated]";
        }

        try {
            $response = Http::timeout(30)
                ->retry(3, 2000)
                ->post("https://generativelanguage.googleapis.com/v1/models/{$this->model}:generateContent?key={$this->apiKey}", [
                    'contents' => [['parts' => [['text' => $prompt]]]],
                    'generationConfig' => [
                        'maxOutputTokens' => 400,
                        'temperature' => 0.7,
                    ]
                ])
                ->throw();

            $aiResponse = $response->json('candidates.0.content.parts.0.text') ?? "I am processing your request. Please hold.";

            // 3. Persist interaction via Repository
            $this->repository->create([
                'session_id' => $sessionId,
                'user_message' => $message,
                'ai_response' => $aiResponse,
                'context' => $context
            ]);

            // 4. Cache successful result
            Cache::put($cacheKey, $aiResponse, 120);

            return $aiResponse;

        } catch (\Exception $e) {
            Log::error("AiService Exception: " . $e->getMessage());
            
            $errorMsg = "Systems currently re-calibrating. Please retry shortly.";
            
            // Handle Quota/Rate Limit (429) specifically
            if (str_contains(strtolower($e->getMessage()), '429') || str_contains(strtolower($e->getMessage()), 'quota')) {
                $errorMsg = "We have reached the free-tier limit for now. Please wait a few minutes before trying again.";
            }
            
            $this->repository->create([
                'session_id' => $sessionId,
                'user_message' => $message,
                'ai_response' => $errorMsg,
                'context' => $context
            ]);
            
            return $errorMsg;
        }
    }

    /**
     * Build a professional prompt based on context.
     */
    protected function buildPrompt(string $message, $history, ?string $context): string
    {
        $cmsKnowledge = $this->fetchCmsKnowledge($message, $context);

        $systemInstructions = "You are a helpful and professional assistant for a CMS dashboard. 
        Your goal is to provide clear, simple information using a specific design pattern.
        
        STRICT DESIGN RULES:
        1. DO NOT use markdown bold (no ** or * symbols).
        2. Use the '•' character for bullet points.
        3. Every bullet point MUST start on its own new line.
        4. The description MUST be on a new line below the title, with two spaces of indentation.
        5. Use EXACTLY ONE line break between every single bullet-point group (NO double spacing).
        
        Example Format:
        • Service Name
          Simple description here
        • Next Service
          Another simple description
        
        TONE & LANGUAGE RULES:
        1. Always start with a warm, friendly, and helpful greeting.
        2. Use very simple, professional, and friendly words.
        3. LANGUAGE: If the user asks in Bangla, you MUST answer in Bangla. If they ask in English, answer in English.
        4. Be brief and helpful.
        
        CMS KNOWLEDGE BASE (Use this info to answer):
        {$cmsKnowledge}
        
        Context: " . ($context ?? "General assistance") . ".
        Follow the design rules strictly. Ensure every bullet and description starts on a fresh line.";

        $historyContext = "";
        // Reduced history window to 4 items to save tokens
        foreach ($history->take(-4) as $chat) { 
            $historyContext .= "User: {$chat->user_message}\nAI: {$chat->ai_response}\n";
        }

        return "{$systemInstructions}\n\nRecent History:\n{$historyContext}\n\nCurrent Question: {$message}";
    }

    /**
     * Fetch relevant CMS data to augment the prompt.
     */
    protected function fetchCmsKnowledge(string $message, ?string $context): string
    {
        $knowledge = "";
        $message = strtolower($message);

        // 1. Fetch Services - Limit to 3 to avoid token bloat
        if (preg_match('/\bservices?\b|\boffer\b|\bdo you do\b/i', $message)) {
            $services = $this->serviceService->getActiveServices()->take(3);
            $knowledge .= "\nSERVICES OFFERED:\n";
            foreach ($services as $s) {
                $knowledge .= "- {$s->name}: {$s->description}\n";
            }
        }

        // 2. Fetch About Info if relevant
        if (preg_match('/\babout\b.*\b(company|you|us)\b|\bwho are\b/i', $message)) {
            $about = $this->aboutService->getActiveAbout();
            if ($about) {
                $knowledge .= "\nABOUT COMPANY:\n";
                $knowledge .= "Title: {$about->title}\nDescription: {$about->description}\nYears: {$about->year}\n";
                if ($about->features) {
                    $knowledge .= "Core Strengths: " . implode(', ', array_slice($about->features, 0, 4)) . "\n";
                }
            }
        }

        // 3. Fetch Projects - Limit to 3 to avoid token bloat
        if (preg_match('/\bprojects?\b|\bportfolio\b|\bwork\b/i', $message)) {
            $projects = \App\Models\Project::where('status', 'active')->latest()->take(3)->get();
            $knowledge .= "\nRECENT PROJECTS:\n";
            foreach ($projects as $p) {
                $knowledge .= "- {$p->title}: {$p->objective}\n";
            }
        }

        // 4. Fetch Plans/Packages - Limit to 3 to avoid token bloat
        if (preg_match('/\bpackages?\b|\bplans?\b|\bprices?\b|\bpricing\b|\bcost\b/i', $message)) {
            $plans = $this->planService->getActivePlans()->take(3);
            $knowledge .= "\nPRICING PACKAGES/PLANS:\n";
            foreach ($plans as $p) {
                $knowledge .= "- {$p->title}: Monthly: {$p->monthly_price}, Yearly: {$p->yearly_price}. {$p->description}\n";
            }
        }

        // 5. Fetch Contact Info if relevant
        if (preg_match('/\bcontact\b|\bemail\b|\bphone\b|\bnumber\b|\baddress\b|\blocated\b/i', $message)) {
            $contact = $this->contactService->getActiveContact();
            if ($contact) {
                $knowledge .= "\nOFFICE CONTACT INFO:\n";
                $knowledge .= "Office: {$contact->office_name}\n";
                $knowledge .= "Email: {$contact->email}\n";
                $knowledge .= "Phone: {$contact->phone}\n";
                $knowledge .= "Address: {$contact->address_line}, {$contact->country}\n";
            }
        }

        return $knowledge;
    }

    /**
     * Retrieve history for frontend sync.
     */
    public function getHistory(string $sessionId)
    {
        return $this->repository->getHistory($sessionId);
    }

    /**
     * Reset conversation.
     */
    public function reset(string $sessionId)
    {
        $this->repository->clearHistory($sessionId);
    }
}

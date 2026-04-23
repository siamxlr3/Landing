<?php

namespace Database\Seeders;

use App\Models\Plan;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $plans = [
            [
                'title' => 'Starter Package',
                'description' => 'Essential development for early stage projects',
                'monthly_price' => 999,
                'yearly_price' => 799,
                'features' => [
                    "Platform: Single (Desktop or Mobile)",
                    "UI/UX Design: Basic Templates",
                    "Backend: Pre-built Solutions",
                    "Revisions: 2 Rounds",
                    "Support: 3 Months",
                    "AI Features: None",
                    "API Integrations: Up to 2",
                    "Analytics: Basic"
                ],
                'popular' => false,
                'color' => '#3b82f6',
                'order_num' => 1,
            ],
            [
                'title' => 'Professional Suite',
                'description' => 'Comprehensive solutions for growing businesses',
                'monthly_price' => 4999,
                'yearly_price' => 3999,
                'features' => [
                    "Platform: Cross-Platform",
                    "UI/UX Design: Custom Design",
                    "Backend: Custom Development",
                    "Revisions: 5 Rounds",
                    "Support: 12 Months",
                    "AI Features: Basic Integration",
                    "API Integrations: Up to 5",
                    "Analytics: Advanced"
                ],
                'popular' => true,
                'color' => '#06b6d4',
                'order_num' => 2,
            ],
            [
                'title' => 'Enterprise System',
                'description' => 'End-to-end solutions with cutting-edge technology',
                'monthly_price' => 9999,
                'yearly_price' => 7999,
                'features' => [
                    "Platform: Multi-Platform Ecosystem",
                    "UI/UX Design: Premium Custom Design",
                    "Backend: Scalable Architecture",
                    "Revisions: Unlimited",
                    "Support: 24/7 Priority",
                    "AI Features: Custom AI Models",
                    "API Integrations: Unlimited",
                    "Analytics: Enterprise + AI Insights"
                ],
                'popular' => false,
                'color' => '#6366f1',
                'order_num' => 3,
            ],
        ];

        foreach ($plans as $plan) {
            Plan::create($plan);
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Operational;
use Illuminate\Database\Seeder;

class OperationalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Primary Operational Node for Landing Page
        $hero = Operational::create([
            'title' => 'Metrics Matter.',
            'description' => 'Propelling enterprise growth through precision engineering and scalable digital ecosystems.',
            'status' => 'active',
        ]);

        $hero->items()->createMany([
            ['name' => 'Active Projects', 'quantity' => 24],
            ['name' => 'Digital Products', 'quantity' => 12],
            ['name' => 'System Experts', 'quantity' => 8],
            ['name' => 'Regional Hubs', 'quantity' => 5],
            ['name' => 'Happy Clients', 'quantity' => 120],
            ['name' => 'Years Experience', 'quantity' => 10],
        ]);

        // Secondary Node for Dashboard Testing
        $ops = Operational::create([
            'title' => 'Genome Sync Alpha',
            'description' => 'Interface for pharmacy-grade resource allocation and mission mapping.',
            'status' => 'pending',
        ]);

        $ops->items()->createMany([
            ['name' => 'Cloud Nodes', 'quantity' => 14],
            ['name' => 'Security Patches', 'quantity' => 82],
        ]);
    }
}

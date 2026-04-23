<?php

namespace Database\Seeders;

use App\Models\About;
use Illuminate\Database\Seeder;

class AboutSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        About::create([
            'title' => 'Scalable Architecture. Professional Excellence.',
            'description' => 'At Mystrix IT, we build custom software solutions that fit actual business needs, not generic templates. Our automation-first approach lifts repetitive pain points through technology, while our commitment to clean code and quick development cycles ensures efficient, purpose-built solutions for startups, organizations, and entrepreneurs.',
            'features' => ['Security First', '99.9% Uptime', 'Global Support', 'Tailored UX'],
            'year' => 10,
            'status' => 'active',
        ]);
    }
}

<?php

namespace Database\Seeders;

use App\Models\Board;
use Illuminate\Database\Seeder;

class BoardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $members = [
            [
                'name' => 'Alexander Vance',
                'designation' => 'Chief Executive Officer',
                'image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
                'description' => 'Visionary leader with 20+ years in deep tech and autonomous systems engineering. Alexander has pioneered architectural shifts in decentralized computational networks.',
                'primary_focus' => 'Strategic Growth & Global Vision',
                'status' => 'active',
            ],
            [
                'name' => 'Elena Rodriguez',
                'designation' => 'Chief Technology Officer',
                'image' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop',
                'description' => 'Leading quantum computing research and architecting scalable neural networks. Elena’s work bridges the gap between high-performance hardware and sentient logic.',
                'primary_focus' => 'Neural Systems & Quantum Architecture',
                'status' => 'active',
            ],
            [
                'name' => 'Marcus Thorne',
                'designation' => 'Chief Design Officer',
                'image' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
                'description' => 'Pioneer of immersive HMI and futuristic interface paradigms. Marcus believes that the line between human perception and digital reality should be imperceptible.',
                'primary_focus' => 'Experience Design & Human-Machine Interfacing',
                'status' => 'active',
            ],
            [
                'name' => 'Dr. Sarah Chen',
                'designation' => 'Head of AI Research',
                'image' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop',
                'description' => 'Stanford alumna specializing in generative architectures and ethical AI systems. Dr. Chen is focused on building models that mirror human-like reasoning safely.',
                'primary_focus' => 'Generative Logic & AI Ethics',
                'status' => 'active',
            ],
            [
                'name' => 'Jameson Blake',
                'designation' => 'VP of Engineering',
                'image' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop',
                'description' => 'Hardening production environments and ensuring global infrastructure resilience. Jameson is the architect behind our multi-layered security mesh.',
                'primary_focus' => 'Infrastructure Resilience & Security',
                'status' => 'active',
            ]
        ];

        foreach ($members as $member) {
            Board::create($member);
        }
    }
}

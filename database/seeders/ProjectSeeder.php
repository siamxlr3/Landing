<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = [
            [
                'title' => 'AI Genome Mapping',
                'name' => 'Biotechnology & AI',
                'description' => 'Mapping the human genome using deep learning for early-stage disease detection. Our adaptive neural models identify genetic markers with unprecedented precision, accelerating personalized medicine protocols.',
                'efficiency' => 99.80,
                'objective' => 'Personalized Medicine & Genetic Synthesis',
                'image' => 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?auto=format&fit=crop&q=80&w=1200',
                'status' => 'active',
            ],
            [
                'title' => 'Post-Quantum Cryptography',
                'name' => 'Cybersecurity',
                'description' => 'Developing lattice-based cryptographic algorithms resilient to quantum computing threats. We are hardening global data infrastructure against the next generation of computational decryption attacks.',
                'efficiency' => 94.50,
                'objective' => 'Asymmetric Encryption & Data Sovereignty',
                'image' => 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1200',
                'status' => 'active',
            ],
            [
                'title' => 'Neural Architecture Search',
                'name' => 'Machine Learning',
                'description' => 'Automated design of neural networks for optimized server-side processing. By evolving model architectures in real-time, we reduce computational overhead while maximizing sentient response logic.',
                'efficiency' => 40.00,
                'objective' => 'Autonomous Modeling & Synaptic Logic',
                'image' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
                'status' => 'completed',
            ],
            [
                'title' => 'Molecular Dynamics Simulation',
                'name' => 'Pharmacology',
                'description' => 'Simulating protein-ligand interactions at the atomic level to discover new drug candidates. Our high-throughput virtual screening platform identifies high-affinity compounds for target receptors.',
                'efficiency' => 88.20,
                'objective' => 'Targeted Drug Discovery & Synthesis',
                'image' => 'https://images.unsplash.com/photo-1532187875605-1ef6c237a1c4?auto=format&fit=crop&q=80&w=1200',
                'status' => 'pending',
            ],
        ];

        foreach ($projects as $project) {
            // Note: In a real scenario, we'd seed local file paths, 
            // but for this demo, we'll store the Unsplash URLs directly 
            // to ensure immediate visual wow factor without manual uploads.
            Project::create($project);
        }
    }
}

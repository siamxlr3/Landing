<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $clients = [
            [
                'name' => 'TechNova',
                'image' => 'https://cdn.worldvectorlogo.com/logos/google-2015.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Aria Systems',
                'image' => 'https://cdn.worldvectorlogo.com/logos/microsoft-5.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Nexith',
                'image' => 'https://cdn.worldvectorlogo.com/logos/apple-11.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Quantum',
                'image' => 'https://cdn.worldvectorlogo.com/logos/tesla-9.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Stellar',
                'image' => 'https://cdn.worldvectorlogo.com/logos/amazon-2.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Vertex',
                'image' => 'https://cdn.worldvectorlogo.com/logos/facebook-3.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Nebula',
                'image' => 'https://cdn.worldvectorlogo.com/logos/twitter-6.svg',
                'status' => 'active',
            ],
            [
                'name' => 'Apex',
                'image' => 'https://cdn.worldvectorlogo.com/logos/netflix-3.svg',
                'status' => 'active',
            ],
        ];

        foreach ($clients as $client) {
            Client::create($client);
        }
    }
}

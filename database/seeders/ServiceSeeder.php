<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            ['name' => 'Custom Software', 'description' => 'Tailored applications built around your needs — nothing extra, nothing missing.', 'icon' => 'Server'],
            ['name' => 'Automation Solutions', 'description' => 'Automation in every step — reducing manual work via intelligent software systems.', 'icon' => 'Zap'],
            ['name' => 'Web & App Development', 'description' => 'Innovative web applications and mobile apps built with cutting-edge technologies.', 'icon' => 'Globe'],
            ['name' => 'Training & Internship', 'description' => 'Web Design & Development Courses and Internship Programs to cultivate next-gen developers.', 'icon' => 'GraduationCap'],
            ['name' => 'IoT Solutions', 'description' => 'Advanced IoT connectivity solutions for modern enterprises and smart device integration.', 'icon' => 'Cloud'],
            ['name' => 'ERP Solutions', 'description' => 'Robust Enterprise Resource Planning solutions designed for scalability and efficiency.', 'icon' => 'Database'],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}

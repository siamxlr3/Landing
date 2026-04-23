<?php

namespace Database\Seeders;

use App\Models\Contact;
use Illuminate\Database\Seeder;

class ContactSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $contacts = [
            [
                'office_name' => 'Command Center',
                'address_line' => 'Nikunja 2, Dhaka 1229',
                'country' => 'Bangladesh',
                'description' => 'Bangladesh Operations HQ',
                'status' => 'active',
            ],
            [
                'office_name' => 'Voice Uplink',
                'address_line' => '+88 01784904901',
                'country' => 'Bangladesh',
                'description' => 'Available 24/7 for Critical Support',
                'status' => 'active',
            ],
            [
                'office_name' => 'Encrypted Mail',
                'address_line' => 'mystrixit@gmail.com',
                'country' => 'Bangladesh',
                'description' => 'Standard Response Time: < 2 Hours',
                'status' => 'active',
            ],
        ];

        foreach ($contacts as $contact) {
            Contact::create($contact);
        }
    }
}

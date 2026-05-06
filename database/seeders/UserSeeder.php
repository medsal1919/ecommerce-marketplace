<?php

namespace Database\Seeders;

use App\VendorStatusEnum;
use App\Models\User;
use App\Models\Vendor;
use App\RolesEnum;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create(['name' => 'User', 'email' => 'user@example.com'])
                       ->assignRole(RolesEnum::User->value);

        $vendor = User::factory()->create(['name' => 'Vendor', 'email' => 'vendor@example.com'])
                       ->assignRole(RolesEnum::Vendor->value);

        Vendor::create([
            'user_id'    => $vendor->id,
            'status'     => VendorStatusEnum::Approved->value,
            'store_name' => 'My Store',
        ]);

        User::factory()->create(['name' => 'Admin', 'email' => 'admin@example.com'])
                       ->assignRole(RolesEnum::Admin->value);
    }
}
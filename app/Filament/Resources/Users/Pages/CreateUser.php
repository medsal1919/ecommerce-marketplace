<?php

namespace App\Filament\Resources\Users\Pages;

use App\Filament\Resources\Users\UserResource;
use App\Models\Vendor;
use App\RolesEnum;
use App\VendorStatusEnum;
use Filament\Resources\Pages\CreateRecord;

class CreateUser extends CreateRecord
{
    protected static string $resource = UserResource::class;
    public ?string $selectedRole = null;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $this->selectedRole = $data['role_input'] ?? null;
        unset($data['role_input']);
        return $data;
    }

    protected function afterCreate(): void
    {
        if ($this->selectedRole) {
            $this->record->syncRoles([$this->selectedRole]);

            if ($this->selectedRole === RolesEnum::Vendor->value) {
                Vendor::create([
                    'user_id'    => $this->record->id,
                    'status'     => VendorStatusEnum::Approved->value,
                    'store_name' => $this->record->name . "'s Store",
                ]);
            }
        }
    }
}
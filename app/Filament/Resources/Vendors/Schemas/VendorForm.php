<?php

namespace App\Filament\Resources\Vendors\Schemas;

use App\VendorStatusEnum;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class VendorForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('store_name')
                ->required()
                ->maxLength(255),

            TextInput::make('store_address')
                ->nullable(),

            Select::make('status')
                ->options([
                    VendorStatusEnum::Pending->value  => 'Pending',
                    VendorStatusEnum::Approved->value => 'Approved',
                    VendorStatusEnum::Rejected->value => 'Rejected',
                ])
                ->required(),
        ]);
    }
}
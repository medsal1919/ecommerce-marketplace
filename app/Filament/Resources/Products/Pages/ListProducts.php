<?php

namespace App\Filament\Resources\Products\Pages;

use App\Filament\Resources\Products\ProductResource;
use App\RolesEnum;
use Filament\Actions\CreateAction;
use Filament\Facades\Filament;
use Filament\Resources\Pages\ListRecords;

class ListProducts extends ListRecords
{
    protected static string $resource = ProductResource::class;

    protected function getHeaderActions(): array
    {
        $user = Filament::auth()->user();

        if ($user->hasRole(RolesEnum::Admin)) {
            return [];
        }

        return [
            CreateAction::make(),
        ];
    }
}

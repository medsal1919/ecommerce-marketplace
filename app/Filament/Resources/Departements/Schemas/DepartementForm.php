<?php

namespace App\Filament\Resources\Departements\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class DepartementForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255)
                    ->live(onBlur:true)
                    ->afterStateUpdated(fn($state, callable $set) => 
                    $set('slug', str($state)->slug())
                ),
                TextInput::make('slug')
                    ->required()
                    ->unique(ignoreRecord:true)
                    ->maxLength(255),
                
                TextInput::make('meta_title')
                    ->required()
                    ->maxLength(255),

                TextInput::make('meta_description')
                     ->required()
                     ->maxLength(255),

                Toggle::make('active')
                     ->default(true),
                   
            ]);
    }
}

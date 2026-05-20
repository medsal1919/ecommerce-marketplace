<?php

namespace App\Filament\Resources\Vendors\Tables;

use App\VendorStatusEnum;
use Filament\Actions\DeleteAction;
use Filament\Tables\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Filament\Actions\Action;

class VendorsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('user.name')
                    ->label('Vendor Name')
                    ->searchable()
                    ->sortable(),

                TextColumn::make('store_name')
                    ->searchable()
                    ->sortable(),

                TextColumn::make('store_address')
                    ->placeholder('—'),

                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        VendorStatusEnum::Approved->value => 'success',
                        VendorStatusEnum::Pending->value  => 'warning',
                        VendorStatusEnum::Rejected->value => 'danger',
                    }),

                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options([
                        VendorStatusEnum::Pending->value  => 'Pending',
                        VendorStatusEnum::Approved->value => 'Approved',
                        VendorStatusEnum::Rejected->value => 'Rejected',
                    ]),
            ])
            ->actions([
                \Filament\Actions\EditAction::make(),
                DeleteAction::make(),
            ])
            ->defaultSort('created_at', 'desc');
    }
}
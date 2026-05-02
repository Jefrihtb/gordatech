<?php

namespace App\Filament\Resources\Clients\Schemas;

use Filament\Schemas\Schema;

class ClientForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                \Filament\Forms\Components\TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                \Filament\Forms\Components\FileUpload::make('logo')
                    ->image()
                    ->disk('public')
                    ->directory('clients'),
            ]);
    }
}

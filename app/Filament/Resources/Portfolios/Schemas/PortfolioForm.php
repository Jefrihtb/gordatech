<?php

namespace App\Filament\Resources\Portfolios\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class PortfolioForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('category')
                    ->required(),
                Textarea::make('challenge')
                    ->columnSpanFull(),
                Textarea::make('work')
                    ->columnSpanFull(),
                Textarea::make('result')
                    ->columnSpanFull(),
                FileUpload::make('image')
                    ->image()
                    ->disk('public')
                    ->directory('portfolios'),
                FileUpload::make('client_logo')
                    ->image()
                    ->disk('public')
                    ->directory('portfolios/clients')
                    ->label('Client Logo'),
            ]);
    }
}

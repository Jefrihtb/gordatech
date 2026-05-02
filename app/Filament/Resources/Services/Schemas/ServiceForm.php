<?php

namespace App\Filament\Resources\Services\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class ServiceForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required(),
                Textarea::make('desc')
                    ->columnSpanFull(),
                \Filament\Forms\Components\TagsInput::make('items')
                    ->columnSpanFull(),
                \Filament\Forms\Components\Select::make('icon')
                    ->options([
                        'Users' => 'Users',
                        'TrendingUp' => 'TrendingUp',
                        'Globe' => 'Globe',
                        'Layout' => 'Layout',
                        'Cpu' => 'Cpu',
                        'ShieldCheck' => 'ShieldCheck',
                        'Settings' => 'Settings',
                    ]),
                TextInput::make('result'),
            ]);
    }
}

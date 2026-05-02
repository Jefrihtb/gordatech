<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $services = [
            [
                "title" => "Strategi Bisnis & Customer",
                "desc" => "Fondasi sebelum semua aktivitas berjalan. Kami membantu menentukan arah bisnis yang jelas.",
                "items" => ["Customer Strategy", "Business & Market Insight", "Customer Journey Mapping"],
                "icon" => "Users",
                "result" => "Arah bisnis jelas & keputusan lebih tepat"
            ],
            [
                "title" => "Marketing, Sales & Growth",
                "desc" => "Memastikan jualan lebih terarah, konsisten, dan terukur melalui channel digital.",
                "items" => ["Performance Advertising", "Social Media Marketing", "Sales Funnel & Lead Management"],
                "icon" => "TrendingUp",
                "result" => "Penjualan lebih konsisten & terukur"
            ],
            [
                "title" => "Digital Product & Platform",
                "desc" => "Aset digital yang menjadi mesin bisnis Anda untuk skalabilitas tanpa batas.",
                "items" => ["Web Development", "Mobile Applications", "Digital Commerce Platforms"],
                "icon" => "Globe",
                "result" => "Operasional rapi & siap scale"
            ],
            [
                "title" => "Customer Experience & Service",
                "desc" => "Merancang sistem agar customer merasa nyaman dan menjadi pelanggan setia.",
                "items" => ["Service Design", "CX Strategy", "Loyalty Systems"],
                "icon" => "Layout",
                "result" => "Kepuasan & loyalitas meningkat"
            ],
            [
                "title" => "Automation & Intelligent AI",
                "desc" => "Optimasi proses bisnis agar lebih efisien dan mengurangi beban kerja manual.",
                "items" => ["AI & Machine Learning", "Process Automation", "IoT Solutions"],
                "icon" => "Cpu",
                "result" => "Efisiensi naik & risiko berkurang"
            ],
            [
                "title" => "IT Support & Maintenance",
                "desc" => "Menjaga infrastruktur teknologi tetap stabil dan aman 24/7.",
                "items" => ["Managed IT Services", "Network Security", "Cloud Infrastructure"],
                "icon" => "ShieldCheck",
                "result" => "Downtime berkurang secara signifikan"
            ]
        ];

        foreach ($services as $service) {
            \App\Models\Service::create($service);
        }

        $clients = [
            ["name" => "Midea - Service Center"],
            ["name" => "PT Alpine Resources Commodities"],
            ["name" => "JJUPVC"],
            ["name" => "BHP Medan (Kemenkumham)"],
            ["name" => "LKP Metronics Medan"],
            ["name" => "CV Ronald Motor"],
            ["name" => "PT Alfa Best Sumatera"],
            ["name" => "Bengkel Minimalis Las Medan"],
            ["name" => "PT Wira Pradana Mukti"],
            ["name" => "CV IBAS"],
            ["name" => "CV Tiga Saudara Teknik"]
        ];

        foreach ($clients as $client) {
            \App\Models\Client::create($client);
        }

        $portfolios = [
            [
                "name" => "Midea - Service Center",
                "category" => "IT Support & Maintenance",
                "challenge" => "Perangkat kerja & jaringan operasional harus selalu stabil untuk melayani pelanggan tanpa gangguan teknis.",
                "work" => "Maintenance rutin, troubleshooting hardware/software, optimasi jaringan on-site & remote.",
                "result" => "Downtime berkurang drastis, tim operasional bekerja lebih fokus dan efisien."
            ],
            [
                "name" => "PT Alpine Resources Commodities",
                "category" => "Digital Product & System Development",
                "challenge" => "Pendataan inventory dan dokumen bea cukai masih manual, rawan kesalahan, dan tidak transparan.",
                "work" => "Pengembangan sistem web inventory terpusat & digitalisasi alur ekspor-impor real-time.",
                "result" => "Data lebih transparan, laporan akurat, dan kontrol operasional lebih jelas."
            ],
            [
                "name" => "JJUPVC",
                "category" => "Marketing & Digital Branding",
                "challenge" => "Promosi tidak konsisten, branding visual kurang maksimal, dan leads belum terkelola optimal.",
                "work" => "Strategi digital marketing, optimasi WA Business, dan pendampingan teknik closing admin.",
                "result" => "Brand lebih terpercaya, konversi leads meningkat, dan alur komunikasi terstruktur."
            ]
        ];

        foreach ($portfolios as $portfolio) {
            \App\Models\Portfolio::create($portfolio);
        }
    }
}

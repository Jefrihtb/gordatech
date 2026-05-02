import React, { useState, useEffect, useMemo } from 'react';
import {
    ChevronRight,
    MessageCircle,
    Globe,
    ShieldCheck,
    Cpu,
    TrendingUp,
    Users,
    Settings,
    Layout,
    X,
    Mail,
    Clock,
    ArrowRight
} from 'lucide-react';
import { Head, usePage } from '@inertiajs/react';

const IconMap = {
    Users, TrendingUp, Globe, Layout, Cpu, ShieldCheck, Settings
};

const getIcon = (name) => {
    const Icon = IconMap[name] || Settings;
    return <Icon className="w-6 h-6" />;
};

// --- Assets & Icons ---
const Logo = () => {
    const { appLogoUrl } = usePage().props;
    return <img src={appLogoUrl || "/images/logo.png"} alt="Gordatech Digital Partner" className="h-10 md:h-12 w-auto object-contain" />;
};

const DottedBg = () => (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
    </div>
);

// --- Data ---
const SERVICES = [
    {
        id: 1,
        title: "Strategi Bisnis & Customer",
        desc: "Fondasi sebelum semua aktivitas berjalan. Kami membantu menentukan arah bisnis yang jelas.",
        items: ["Customer Strategy", "Business & Market Insight", "Customer Journey Mapping"],
        icon: <Users className="w-6 h-6" />,
        result: "Arah bisnis jelas & keputusan lebih tepat"
    },
    {
        id: 2,
        title: "Marketing, Sales & Growth",
        desc: "Memastikan jualan lebih terarah, konsisten, dan terukur melalui channel digital.",
        items: ["Performance Advertising", "Social Media Marketing", "Sales Funnel & Lead Management"],
        icon: <TrendingUp className="w-6 h-6" />,
        result: "Penjualan lebih konsisten & terukur"
    },
    {
        id: 3,
        title: "Digital Product & Platform",
        desc: "Aset digital yang menjadi mesin bisnis Anda untuk skalabilitas tanpa batas.",
        items: ["Web Development", "Mobile Applications", "Digital Commerce Platforms"],
        icon: <Globe className="w-6 h-6" />,
        result: "Operasional rapi & siap scale"
    },
    {
        id: 4,
        title: "Customer Experience & Service",
        desc: "Merancang sistem agar customer merasa nyaman dan menjadi pelanggan setia.",
        items: ["Service Design", "CX Strategy", "Loyalty Systems"],
        icon: <Layout className="w-6 h-6" />,
        result: "Kepuasan & loyalitas meningkat"
    },
    {
        id: 5,
        title: "Automation & Intelligent AI",
        desc: "Optimasi proses bisnis agar lebih efisien dan mengurangi beban kerja manual.",
        items: ["AI & Machine Learning", "Process Automation", "IoT Solutions"],
        icon: <Cpu className="w-6 h-6" />,
        result: "Efisiensi naik & risiko berkurang"
    },
    {
        id: 6,
        title: "IT Support & Maintenance",
        desc: "Menjaga infrastruktur teknologi tetap stabil dan aman 24/7.",
        items: ["Managed IT Services", "Network Security", "Cloud Infrastructure"],
        icon: <ShieldCheck className="w-6 h-6" />,
        result: "Downtime berkurang secara signifikan"
    }
];



// --- Components ---

const Navbar = ({ setPage, currentPage }) => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setPage('home')}>
                <div className="transform group-hover:scale-105 transition-transform duration-500">
                    <Logo />
                </div>
                <div className="flex flex-col justify-center">
                    <div className="text-xl md:text-[22px] leading-none tracking-tight" style={{ fontFamily: 'Gotham, Montserrat, sans-serif' }}>
                        <span className="font-bold text-cyan-500">GORDATECH</span>
                    </div>
                    <span className="text-[7.5px] md:text-[8.5px] text-slate-400 tracking-[0.3em] uppercase font-medium mt-1" style={{ fontFamily: 'Gotham, Montserrat, sans-serif' }}>
                        Your Trusted Digital Partner
                    </span>
                </div>
            </div>

            <div className="hidden md:flex items-center gap-10">
                {['Beranda', 'Layanan', 'Portfolio', 'Tentang'].map((item) => (
                    <button
                        key={item}
                        onClick={() => setPage(item.toLowerCase() === 'beranda' ? 'home' : item.toLowerCase())}
                        className={`text-sm font-semibold transition-all ${(currentPage === item.toLowerCase() || (item === 'Beranda' && currentPage === 'home'))
                            ? 'text-cyan-600'
                            : 'text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        {item}
                    </button>
                ))}
                <a
                    href="https://wa.me/62818880497"
                    className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-cyan-600 transition-all transform hover:-translate-y-0.5"
                >
                    Hubungi Kami
                </a>
            </div>
        </div>
    </nav>
);

const FormattedText = ({ text, className = "text-slate-600" }) => {
    if (!text) return null;

    const lines = text.split('\n');
    let currentList = [];
    const elements = [];

    lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return;

        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
            const cleanText = trimmed.substring(1).trim();
            currentList.push(<li key={`li-${idx}`} className="pl-1">{cleanText}</li>);
        } else {
            if (currentList.length > 0) {
                elements.push(<ul key={`ul-${idx}`} className="list-disc pl-5 space-y-2 mb-4 marker:text-cyan-500">{currentList}</ul>);
                currentList = [];
            }
            if (trimmed.endsWith(':')) {
                elements.push(<div key={`h-${idx}`} className="font-bold text-slate-800 mb-2 mt-4 first:mt-0">{trimmed}</div>);
            } else {
                elements.push(<p key={`p-${idx}`} className="mb-4 last:mb-0">{trimmed}</p>);
            }
        }
    });

    if (currentList.length > 0) {
        elements.push(<ul key={`ul-end`} className="list-disc pl-5 space-y-2 mb-4 last:mb-0 marker:text-cyan-500">{currentList}</ul>);
    }

    return <div className={`leading-relaxed font-medium text-justify ${className}`}>{elements}</div>;
};

const PortfolioModal = ({ project, onClose }) => {
    if (!project) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative bg-white w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-3 bg-slate-100/80 backdrop-blur-sm hover:bg-slate-200 rounded-full transition-colors z-20 shadow-sm"
                >
                    <X className="w-6 h-6 text-slate-900" />
                </button>

                <div className="bg-slate-50 p-8 md:p-14 flex flex-col justify-center md:w-5/12 flex-shrink-0 z-10 border-b md:border-b-0 md:border-r border-slate-200">
                    <span className="text-cyan-500 font-bold text-sm uppercase tracking-widest mb-4 inline-block">
                        Case Study
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                        {project.name}
                    </h2>
                    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                        <div className="p-2 bg-cyan-50 rounded-lg">
                            <Settings className="w-5 h-5 text-cyan-600" />
                        </div>
                        <span className="text-sm font-bold text-slate-600">{project.category}</span>
                    </div>
                </div>

                <div className="p-8 md:p-14 bg-white space-y-10 overflow-y-auto md:w-7/12 custom-scrollbar">
                    <div className="max-w-2xl">
                        <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Kebutuhan & Tantangan</h4>
                        <FormattedText text={project.challenge} />
                    </div>
                    <div>
                        <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Solusi Kami</h4>
                        <FormattedText text={project.work} />
                    </div>
                    <div className="p-6 md:p-8 bg-cyan-50 rounded-3xl border border-cyan-100 shadow-sm">
                        <h4 className="text-xs font-black uppercase text-cyan-600 tracking-widest mb-4">Hasil Nyata</h4>
                        <FormattedText text={project.result} className="text-slate-800" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfiniteMarquee = ({ clients, storageUrl }) => (
    <div className="relative py-12 overflow-hidden bg-white">
        {/* Gradient Masks for seamless entry/exit */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-6 mb-10 relative z-20">
            <h2 className="text-center text-slate-400 text-sm md:text-base font-black tracking-[0.3em] uppercase">Trusted By</h2>
            <div className="w-12 h-1 bg-cyan-500 mx-auto mt-6 rounded-full opacity-50"></div>
        </div>

        <div className="flex whitespace-nowrap animate-marquee items-center py-4">
            {[...clients, ...clients, ...clients, ...clients].map((client, idx) => (
                <div key={idx} className="mx-4 md:mx-6 flex-shrink-0 flex items-center justify-center group cursor-default">
                    {client.logo ? (
                        <div className="flex flex-col items-center justify-center gap-2">
                            <img
                                src={`${storageUrl}/${client.logo}`}
                                alt={client.name}
                                className="h-16 md:h-20 max-w-[140px] md:max-w-[200px] w-auto object-contain mix-blend-multiply grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 transform hover:scale-110"
                            />
                            <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] group-hover:text-cyan-500 transition-colors duration-500 text-center max-w-[140px] md:max-w-[180px] whitespace-normal leading-tight">
                                {client.name}
                            </span>
                        </div>
                    ) : (
                        <span className="text-lg md:text-xl font-semibold text-slate-300 tracking-wider opacity-80 group-hover:opacity-100 group-hover:text-cyan-500 transition-all duration-500" style={{ fontFamily: 'Gotham, Montserrat, sans-serif' }}>
                            {client.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
        <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        display: inline-flex;
        animation: marquee 100s linear infinite;
      }
      .animate-marquee:hover {
        animation-play-state: paused;
      }
    `}</style>
    </div>
);

const App = ({ portfolios = [], services = [], clients = [], appLogoUrl = "", storageUrl = "" }) => {
    const [page, setPage] = useState('home');
    const [selectedProject, setSelectedProject] = useState(null);
    const [visiblePortfolios, setVisiblePortfolios] = useState(6);

    // Use fallback data if empty
    const displayServices = services.length > 0 ? services : SERVICES;
    const displayPortfolios = portfolios.length > 0 ? portfolios : [];
    const currentPortfolios = displayPortfolios.slice(0, visiblePortfolios);
    const displayClients = clients.length > 0 ? clients : [];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [page]);

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-cyan-100 selection:text-cyan-900 overflow-x-hidden">
            <Head>
                <title>Gordatech - Digital Partner Transformasi Bisnis</title>
                <meta name="description" content="Gordatech adalah digital agency dan partner strategis untuk pengembangan sistem, website, dan digital marketing UMKM serta korporasi." />
                <meta name="keywords" content="digital agency, web development, IT maintenance, marketing, gordatech" />
                <meta property="og:title" content="Gordatech - Digital Partner Transformasi Bisnis" />
                <meta property="og:description" content="Gordatech adalah digital agency dan partner strategis untuk pengembangan sistem, website, dan digital marketing UMKM serta korporasi." />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={appLogoUrl || "/images/logo.png"} />
            </Head>
            <Navbar setPage={setPage} currentPage={page} />


            {page === 'home' && (
                <>
                    {/* Hero Section */}
                    <section className="relative pt-40 pb-16 px-6 overflow-hidden">
                        <DottedBg />
                        <div className="max-w-5xl mx-auto text-center relative z-10">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 rounded-full border border-cyan-100 mb-8 animate-bounce">
                                <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                                <span className="text-xs font-black text-cyan-600 uppercase tracking-widest">Digital Excellence Partner</span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-10 leading-[0.95]">
                                Partner Strategis <br />
                                <span className="text-cyan-500">Transformasi Bisnis.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
                                Kami merancang ekosistem digital terintegrasi untuk menciptakan nilai bisnis jangka panjang dan ROI yang terukur bagi UMKM hingga Korporasi.
                            </p>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                                <button
                                    onClick={() => setPage('layanan')}
                                    className="w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-[40px] text-lg font-black hover:bg-cyan-600 transition-all transform hover:-translate-y-1 shadow-xl flex items-center justify-center gap-3"
                                >
                                    Lihat Solusi Kami <ArrowRight className="w-5 h-5" />
                                </button>
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col items-start">
                                        <span className="text-2xl font-black text-slate-900">11+</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Klien Terpercaya</span>
                                    </div>
                                    <div className="w-[1px] h-10 bg-slate-200"></div>
                                    <div className="flex flex-col items-start">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3 text-cyan-500" />
                                            <span className="text-[10px] font-black text-cyan-600 uppercase leading-none">&lt; 3 Min</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Response Time</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {displayClients.length > 0 && <InfiniteMarquee clients={displayClients} storageUrl={storageUrl} />}

                    {/* Pillars Grid */}
                    <section className="py-20 px-6 bg-white">
                        <div className="max-w-7xl mx-auto">
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-none">
                                        6 Pilar Utama <br /> Pertumbuhan Digital.
                                    </h2>
                                    <p className="text-slate-500 font-medium">
                                        Layanan kami dirancang sebagai satu kesatuan yang kohesif untuk mendukung operasional dan ekspansi bisnis Anda secara menyeluruh.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setPage('layanan')}
                                    className="text-slate-900 font-black flex items-center gap-2 group border-b-4 border-cyan-500 pb-1"
                                >
                                    Detail Layanan <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {displayServices.map((s) => (
                                    <div key={s.id} className="group bg-white p-10 rounded-[60px] border border-slate-100 hover:border-cyan-200 transition-all hover:shadow-2xl hover:-translate-y-2">
                                        <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-900 group-hover:bg-cyan-500 group-hover:text-white transition-all mb-8">
                                            {typeof s.icon === 'string' ? getIcon(s.icon) : s.icon}
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 mb-4">{s.title}</h3>
                                        <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
                                            {s.desc}
                                        </p>
                                        <div className="space-y-3 pt-6 border-t border-slate-50">
                                            {s.items.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                                                    <span className="text-xs font-bold text-slate-600">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </>
            )}

            {page === 'layanan' && (
                <section className="pt-40 pb-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-10 text-center">Solusi Kami.</h1>
                        <div className="grid gap-16">
                            {displayServices.map((s, idx) => (
                                <div key={s.id} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 p-8 md:p-20 bg-slate-50 rounded-[80px] border border-slate-100`}>
                                    <div className="flex-1 space-y-8">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-cyan-600 shadow-sm">
                                            {typeof s.icon === 'string' ? getIcon(s.icon) : s.icon}
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">{s.title}</h2>
                                        <p className="text-lg text-slate-600 font-medium">{s.desc}</p>
                                        <div className="grid grid-cols-2 gap-4">
                                            {s.items.map((item, i) => (
                                                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 text-sm font-bold text-slate-800">
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex-1 bg-white p-10 rounded-[60px] shadow-inner border border-slate-200 w-full">
                                        <h4 className="text-xs font-black uppercase text-cyan-500 tracking-widest mb-6">Outcome Oriented</h4>
                                        <div className="text-3xl font-black text-slate-900 leading-tight mb-8">
                                            "Hasil yang Kami Berikan: <br /> {s.result}"
                                        </div>
                                        <a href="https://wa.me/62818880497" className="inline-flex items-center gap-3 text-slate-900 font-black hover:text-cyan-600 transition-colors">
                                            Konsultasikan Kebutuhan Ini <ArrowRight className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {page === 'portfolio' && (
                <section className="pt-40 pb-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-24">
                            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-6">Our Work.</h1>
                            <p className="text-slate-500 font-medium max-w-2xl mx-auto">
                                Bukan sekadar pekerjaan, tapi transformasi yang membawa dampak nyata bagi pertumbuhan bisnis klien kami.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {currentPortfolios.map((project, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedProject(project)}
                                    className="group relative h-[400px] bg-slate-900 rounded-[60px] overflow-hidden cursor-pointer shadow-xl transition-all hover:-translate-y-2"
                                >
                                    {project.image ? (
                                        <img src={project.image?.startsWith('http') ? project.image : `${storageUrl}/${project.image}`} alt={project.name} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
                                    ) : (
                                        <>
                                            <div className="absolute inset-0 opacity-40 bg-gradient-to-t from-slate-900 to-transparent"></div>
                                            <div className="absolute inset-0 z-0 bg-slate-800 flex items-center justify-center overflow-hidden">
                                                <Logo />
                                            </div>
                                        </>
                                    )}
                                    <div className="absolute inset-0 z-10 p-10 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent">
                                        <span className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] mb-3 block">
                                            {project.category}
                                        </span>
                                        <h3 className="text-3xl font-black text-white mb-6 leading-tight">
                                            {project.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            Baca Case Study <ChevronRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {visiblePortfolios < displayPortfolios.length && (
                            <div className="mt-16 text-center">
                                <button
                                    onClick={() => setVisiblePortfolios(prev => prev + 6)}
                                    className="px-10 py-4 bg-slate-900 text-white hover:bg-cyan-600 rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-cyan-500/30"
                                >
                                    Eksplorasi Portfolio Lainnya
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {page === 'tentang' && (
                <section className="pt-40 pb-32 px-6 relative">
                    <DottedBg />
                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-12">Tentang Kami.</h1>
                        <div className="bg-white/40 backdrop-blur-md p-10 md:p-20 rounded-[80px] border border-white shadow-2xl text-left space-y-12">
                            <div className="space-y-6">
                                <h3 className="text-2xl font-black text-slate-900">Partner Strategis Transformasi Bisnis</h3>
                                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                    GordaTech lahir dari visi untuk mendemokratisasi teknologi kelas dunia bagi bisnis di segala skala. Kami bukan hanya agensi digital, kami adalah partner yang terlibat langsung dalam arsitektur pertumbuhan Anda.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-12 pt-12 border-t border-slate-100">
                                <div className="space-y-4">
                                    <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">Siapa yang Kami Bantu</h4>
                                    <ul className="space-y-3">
                                        {["Owner & Founder Bisnis", "Tim Manajemen & Operasional", "Brand yang Sedang Bertumbuh", "Bisnis Menuju Sistem Rapi"].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 font-bold text-slate-500">
                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">Filosofi Kerja</h4>
                                    <p className="text-slate-500 font-medium leading-relaxed italic">
                                        "Kami tidak hanya memberikan kode atau konten; kami memberikan ROI dan efisiensi melalui arsitektur digital yang cerdas."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Footer */}
            <footer className="bg-slate-900 pt-32 pb-12 px-6 text-white rounded-t-[80px]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-20 mb-32">
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <Logo />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <div className="text-2xl md:text-[28px] leading-none tracking-tight" style={{ fontFamily: 'Gotham, Montserrat, sans-serif' }}>
                                        <span className="font-bold text-cyan-400">GORDATECH</span>
                                    </div>
                                    <span className="text-[8.5px] md:text-[10px] text-slate-400 tracking-[0.3em] uppercase font-medium mt-1.5" style={{ fontFamily: 'Gotham, Montserrat, sans-serif' }}>
                                        Your Trusted Digital Partner
                                    </span>
                                </div>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black leading-tight">
                                Siap Melangkah Lebih Jauh di <span className="text-cyan-500 underline decoration-4 underline-offset-8">Dunia Digital?</span>
                            </h2>
                            <p className="text-slate-400 font-medium text-lg">
                                Diskusikan tantangan bisnis Anda hari ini. Konsultasi pertama selalu gratis dan tanpa tekanan.
                            </p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl p-10 md:p-14 rounded-[60px] border border-white/10 flex flex-col justify-between">
                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Official Email</span>
                                        <span className="text-xl font-bold">gordatech@gmail.com</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Executive Support</span>
                                        <span className="text-xl font-bold">+62 818 8804 97</span>
                                    </div>
                                </div>
                            </div>
                            <a
                                href="https://wa.me/62818880497"
                                className="mt-12 w-full bg-cyan-500 text-slate-900 py-6 rounded-[40px] text-xl font-black text-center hover:bg-white transition-all transform hover:scale-[1.02]"
                            >
                                Mulai Konsultasi Gratis
                            </a>
                        </div>
                    </div>

                    <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm font-bold">
                        <p>© 2026 GordaTech Digital Partner. All Rights Reserved.</p>
                        <div className="flex items-center gap-8">
                            <span className="hover:text-cyan-500 cursor-pointer">Privacy Policy</span>
                            <span className="hover:text-cyan-500 cursor-pointer">Terms of Service</span>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Portfolio Detail Modal */}
            {selectedProject && (
                <PortfolioModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/62818880497"
                className="fixed bottom-6 right-6 z-[90] flex items-center gap-3.5 bg-white rounded-full p-1.5 pr-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-105 transition-transform duration-300 border border-slate-100 group"
            >
                <img src="/images/whatsapp-logo.png" alt="WhatsApp" className="w-12 h-12 object-contain drop-shadow-sm group-hover:brightness-105 transition-all" />
                <div className="flex flex-col justify-center">
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Konsultasi Gratis</span>
                    <span className="text-sm font-bold text-slate-900 leading-none">Layanan Support 24/7</span>
                </div>
            </a>
        </div>
    );
};

export default App;
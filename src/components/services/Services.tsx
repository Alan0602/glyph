"use client";

import { Globe, Smartphone, Layers, PenTool } from "lucide-react";

const services = [
    {
        title: "Websites",
        icon: Globe,
        description: "High-performance corporate sites, portfolios, and landing pages designed to convert.",
    },
    {
        title: "Applications",
        icon: Smartphone,
        description: "Native and cross-platform mobile apps for iOS and Android.",
    },
    {
        title: "Custom Applications",
        icon: Layers,
        description: "Scalable SaaS platforms, internal tools, and CRM systems tailored to your needs.",
    },
    {
        title: "UI/UX Design",
        icon: PenTool,
        description: "User-centric prototyping, wireframing, and visual systems that delight users.",
    },
];

export default function Services() {
    return (
        <section id="services" className="min-h-screen bg-black py-24 px-6 relative overflow-hidden flex flex-col justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: "url('/services-bg.png')" }}
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
            </div>

            {/* Aurora Overlay */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-neon-purple/10 rounded-full blur-[120px] animate-aurora" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: "-10s" }} />
            </div>

            <div className="max-w-7xl mx-auto relative z-10 w-full">
                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        Our <span className="text-gradient-premium">Expertise</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                        We combine strategy, design, and technology to build digital products that stand out.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-zinc-900/40 backdrop-blur-md rounded-3xl p-10 overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-white/5"
                        >
                            {/* Gradient Border (via pseudo-element or container) */}
                            <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-br from-white/10 to-white/5 group-hover:from-neon-purple group-hover:to-cyan-400 transition-colors duration-500 -z-10" />

                            {/* Inner Background to mask border */}
                            <div className="absolute inset-[1px] bg-black/80 rounded-[23px] -z-10" />

                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-neon-purple/20 transition-colors duration-500">
                                    <service.icon className="w-8 h-8 text-white group-hover:text-neon-purple transition-colors duration-500" />
                                </div>

                                <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-gradient-premium transition-all duration-300">
                                    {service.title}
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


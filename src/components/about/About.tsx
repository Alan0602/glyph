"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code, Figma, Terminal, Database } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
    { title: "Discovery", description: "Understanding your goals and user needs." },
    { title: "Strategy", description: "Planning the roadmap and technical architecture." },
    { title: "Design", description: "Crafting beautiful, intuitive user interfaces." },
    { title: "Development", description: "Building robust, scalable solutions." },
];

const techStack = [
    { name: "React", icon: Code },
    { name: "Figma", icon: Figma },
    { name: "Node.js", icon: Terminal },
    { name: "Database", icon: Database },
];

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const timeline = timelineRef.current;
        const line = lineRef.current;

        if (!container || !timeline || !line) return;

        const ctx = gsap.context(() => {
            // Timeline Animation
            gsap.fromTo(
                line,
                { height: "0%" },
                {
                    height: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: timeline,
                        start: "top center",
                        end: "bottom center",
                        scrub: 1,
                    },
                }
            );

            // Fade in items
            const items = gsap.utils.toArray(".timeline-item");
            items.forEach((item: any) => {
                gsap.fromTo(
                    item,
                    { opacity: 0, x: -50 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 80%",
                        },
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={containerRef} className="min-h-screen bg-black py-24 px-6 relative overflow-hidden flex flex-col justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: "url('/about-bg.png')" }}
                />
                <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Text */}
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
                            We Are <span className="text-gradient-premium">Builders</span>
                        </h1>
                        <p className="text-gray-400 text-xl leading-relaxed mb-12">
                            Born from a passion for code and design, Magic Lamp is a collective of digital artisans. We don't just write code; we craft experiences that resonate.
                        </p>

                        {/* Tech Stack */}
                        <div className="grid grid-cols-4 gap-8">
                            {techStack.map((tech, index) => (
                                <div key={index} className="flex flex-col items-center group">
                                    <div className="w-16 h-16 bg-zinc-900/50 rounded-2xl flex items-center justify-center mb-2 group-hover:bg-white/10 transition-colors duration-300 border border-white/5">
                                        <tech.icon className="w-8 h-8 text-gray-500 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <span className="text-xs text-gray-500 group-hover:text-white transition-colors duration-300">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Process Timeline */}
                    <div ref={timelineRef} className="relative pl-8 border-l border-zinc-800">
                        {/* Animated Line */}
                        <div ref={lineRef} className="absolute top-0 left-[-1px] w-[2px] bg-gradient-to-b from-neon-purple to-cyan-400" />

                        {processSteps.map((step, index) => (
                            <div key={index} className="timeline-item mb-12 relative">
                                <div className="absolute left-[-41px] top-0 w-4 h-4 rounded-full bg-black border-2 border-neon-purple shadow-[0_0_10px_var(--neon-purple)]" />
                                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

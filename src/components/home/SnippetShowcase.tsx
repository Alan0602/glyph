"use client";

import { SplineScene } from "@/components/ui/SplineScene";
import DisplayCards from "@/components/ui/DisplayCards";
import { Sparkles } from "lucide-react";

export default function SnippetShowcase() {
    return (
        <section className="min-h-screen bg-black relative flex items-center justify-center overflow-hidden py-20">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Side: Display Cards */}
                    <div className="flex flex-col items-center lg:items-start space-y-8">
                        <div className="text-center lg:text-left mb-8">
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">
                                Our <span className="text-gradient-premium">Expertise</span>
                            </h2>
                            <p className="text-gray-400 text-lg max-w-md">
                                Discover the cutting-edge technologies and creative solutions we bring to every project.
                            </p>
                        </div>

                        <div className="relative w-full flex justify-center lg:justify-start">
                            <DisplayCards cards={[
                                {
                                    className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0",
                                    icon: <Sparkles className="size-4 text-blue-300" />,
                                    title: "Apps",
                                    description: "iOS & Android Solutions",
                                    date: "Native & Cross-platform",
                                    iconClassName: "text-blue-500",
                                    titleClassName: "text-blue-500",
                                },
                                {
                                    className: "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0",
                                    icon: <Sparkles className="size-4 text-blue-300" />,
                                    title: "Web",
                                    description: "Modern Web Applications",
                                    date: "Next.js & React",
                                    iconClassName: "text-blue-500",
                                    titleClassName: "text-blue-500",
                                },
                                {
                                    className: "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
                                    icon: <Sparkles className="size-4 text-blue-300" />,
                                    title: "UI/UX",
                                    description: "Intuitive Design Systems",
                                    date: "Figma & Prototyping",
                                    iconClassName: "text-blue-500",
                                    titleClassName: "text-blue-500",
                                },
                                {
                                    className: "[grid-area:stack] translate-x-36 translate-y-30 hover:translate-y-20",
                                    icon: <Sparkles className="size-4 text-blue-300" />,
                                    title: "Custom Softwares",
                                    description: "Tailored Business Solutions",
                                    date: "Scalable Architecture",
                                    iconClassName: "text-blue-500",
                                    titleClassName: "text-blue-500",
                                },
                            ]} />
                        </div>
                    </div>

                    {/* Right Side: Spline Scene */}
                    <div className="relative h-[500px] w-full lg:h-[600px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm">
                        <SplineScene
                            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                            className="w-full h-full"
                        />
                        {/* Overlay gradient for better integration */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                    </div>

                </div>
            </div>
        </section>
    );
}

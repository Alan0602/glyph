"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { Send, Copy, Check, ArrowRight } from "lucide-react";

export default function Contact() {
    const [isSending, setIsSending] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const [copied, setCopied] = useState(false);
    const planeRef = useRef<HTMLDivElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);

        // Animate paper plane
        if (planeRef.current) {
            gsap.to(planeRef.current, {
                x: 100,
                y: -100,
                opacity: 0,
                duration: 1,
                ease: "power2.in",
                onComplete: () => {
                    setIsSending(false);
                    setIsSent(true);
                    // Reset plane
                    gsap.set(planeRef.current, { x: 0, y: 0, opacity: 1 });
                },
            });
        }
    };

    const copyEmail = () => {
        navigator.clipboard.writeText("hello@magiclamp.agency");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="contact" className="min-h-screen bg-black flex flex-col justify-center items-center px-6 py-32 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: "url('/contact-bg.png')" }}
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
            </div>

            {/* Aurora Overlay */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[100px] animate-aurora" />
                <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: "-15s" }} />
            </div>

            <div className="max-w-4xl w-full relative z-10">
                <div className="text-center mb-16">
                    <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
                        Let's <span className="text-gradient-premium">Create</span>
                    </h1>
                    <p className="text-gray-400 text-xl">
                        Have an idea? Let's build the future together.
                    </p>
                </div>

                <div className="bg-zinc-900/30 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Name */}
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-transparent transition-colors duration-300 placeholder-gray-600"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-purple to-cyan-400 transition-all duration-500 group-focus-within:w-full" />
                            </div>

                            {/* Email */}
                            <div className="relative group">
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-transparent transition-colors duration-300 placeholder-gray-600"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-purple to-cyan-400 transition-all duration-500 group-focus-within:w-full" />
                            </div>
                        </div>

                        {/* Service Dropdown */}
                        <div className="relative group">
                            <select
                                className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-transparent transition-colors duration-300 appearance-none cursor-pointer"
                                defaultValue=""
                            >
                                <option value="" disabled className="bg-black text-gray-600">Select Service</option>
                                <option value="website" className="bg-black">Website</option>
                                <option value="app" className="bg-black">Mobile App</option>
                                <option value="custom" className="bg-black">Custom Software</option>
                                <option value="design" className="bg-black">UI/UX Design</option>
                            </select>
                            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-purple to-cyan-400 transition-all duration-500 group-focus-within:w-full" />
                        </div>

                        {/* Message */}
                        <div className="relative group">
                            <textarea
                                placeholder="Tell us about your project"
                                rows={4}
                                className="w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-transparent transition-colors duration-300 placeholder-gray-600 resize-none"
                            />
                            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-purple to-cyan-400 transition-all duration-500 group-focus-within:w-full" />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSending || isSent}
                            className="w-full group relative overflow-hidden bg-white text-black font-bold py-6 rounded-full flex justify-center items-center space-x-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple via-cyan-400 to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                                {isSending ? "Sending..." : isSent ? "Message Sent!" : "Send Message"}
                            </span>
                            {!isSent && (
                                <div ref={planeRef} className="relative z-10 group-hover:text-white transition-colors duration-300">
                                    <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
                                </div>
                            )}
                        </button>
                    </form>
                </div>

                {/* Direct Contact */}
                <div className="mt-16 text-center">
                    <button
                        onClick={copyEmail}
                        className="text-gray-500 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2 mx-auto text-sm tracking-widest uppercase"
                    >
                        hello@magiclamp.agency
                        {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                </div>
            </div>
        </section>
    );
}

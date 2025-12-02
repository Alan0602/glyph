"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        if (isOpen) {
            gsap.to(menuRef.current, {
                height: "auto",
                duration: 0.5,
                ease: "power3.out",
            });
            gsap.fromTo(
                linksRef.current?.children || [],
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.2 }
            );
        } else {
            gsap.to(menuRef.current, {
                height: 0,
                duration: 0.5,
                ease: "power3.in",
            });
        }
    }, [isOpen]);

    const scrollToSection = (id: string) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav id="navbar-container" className="fixed top-[100px] left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md opacity-0 -translate-y-full">
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 py-4 flex justify-between items-center shadow-2xl relative overflow-hidden group">

                {/* Glassmorphism Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />

                <Link href="/" className="text-2xl font-bold text-white tracking-tighter relative z-10">
                    Gylph
                </Link>

                {/* Desktop Menu (Hidden on Mobile) */}
                <div className="hidden md:flex space-x-6">
                    {["Services", "About", "Contact"].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group/link"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-neon-purple to-cyan-400 transition-all duration-300 group-hover/link:w-full" />
                        </button>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button onClick={toggleMenu} className="md:hidden text-white focus:outline-none relative z-10">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                ref={menuRef}
                className="overflow-hidden h-0 bg-black/90 backdrop-blur-xl rounded-3xl mt-2 border border-white/10"
            >
                <div ref={linksRef} className="flex flex-col p-6 space-y-4">
                    {["Services", "About", "Contact"].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-lg font-medium text-gray-300 hover:text-white transition-colors text-left"
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}

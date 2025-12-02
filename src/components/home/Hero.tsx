"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightRays from "@/components/ui/LightRays";
import { Typewriter } from "@/components/ui/Typewriter";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const leftHandRef = useRef<HTMLDivElement>(null);
    const rightHandRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [startTyping, setStartTyping] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        const leftHand = leftHandRef.current;
        const rightHand = rightHandRef.current;
        const text = textRef.current;

        if (!section || !leftHand || !rightHand || !text) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "+=100%",
                    scrub: 1,
                    pin: true,
                    onUpdate: (self) => {
                        if (self.progress > 0.3 && !startTyping) {
                            setStartTyping(true);
                        } else if (self.progress < 0.3 && startTyping) {
                            setStartTyping(false);
                        }
                    }
                },
            });

            // Hands moving apart - Increased distance to fit text
            tl.to(leftHand, { x: -400, duration: 1 }, 0)
                .to(rightHand, { x: 400, duration: 1 }, 0);

            // Text fading in
            tl.to(text, { opacity: 1, duration: 0.5 }, 0.3);

            // Navbar revealing
            const navbar = document.getElementById("navbar-container");
            if (navbar) {
                tl.to(navbar, { opacity: 1, yPercent: 0, xPercent: -50, duration: 0.5 }, 0.3);
            }

        }, sectionRef);

        return () => ctx.revert();
    }, [startTyping]);

    return (
        <section ref={sectionRef} className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center">

            {/* LightRays Background - Neon Blue */}
            <div className="absolute inset-0 z-0">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#00D4FF"
                    raysSpeed={0.2}
                    lightSpread={0.2}
                    rayLength={1.5}
                    pulsating={true}
                    mouseInfluence={0.05}
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">

                {/* Text (Centered) */}
                <div ref={textRef} className="absolute z-20 text-center px-4 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 w-full max-w-4xl">
                    {startTyping && (
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
                            <span className="text-gradient-premium">
                                <Typewriter
                                    text={["We Build Digital Experiences.", "The Future is in Your Hands."]}
                                    speed={70}
                                    waitTime={2000}
                                    loop={true}
                                    cursorClassName="text-neon-purple"
                                />
                            </span>
                        </h1>
                    )}
                </div>

                {/* Hands Container */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="flex items-center justify-center gap-[10px]">
                        {/* Left Hand */}
                        <div ref={leftHandRef} className="relative w-[180px] md:w-[250px] h-auto z-20">
                            <Image
                                src="/left.png"
                                alt="Left Hand"
                                width={600}
                                height={600}
                                className="w-full h-auto object-contain drop-shadow-2xl"
                                priority
                                unoptimized
                            />
                        </div>

                        {/* Right Hand */}
                        <div ref={rightHandRef} className="relative w-[180px] md:w-[250px] h-auto z-20">
                            <Image
                                src="/right.png"
                                alt="Right Hand"
                                width={600}
                                height={600}
                                className="w-full h-auto object-contain drop-shadow-2xl"
                                priority
                                unoptimized
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}


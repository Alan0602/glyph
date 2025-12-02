import Link from "next/link";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Column 1: Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">MAGIC LAMP</h2>
                    <p className="text-gray-400 mb-6">
                        We build digital experiences that define the future.
                    </p>
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} Magic Lamp. All rights reserved.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {["Home", "Services", "About", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                                    className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3: Social & CTA */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                    <div className="flex space-x-4 mb-6">
                        {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
                            >
                                <Icon size={24} />
                            </a>
                        ))}
                    </div>
                    <p className="text-xl font-bold text-white">
                        Let's build something <span className="text-neon-purple">amazing</span>.
                    </p>
                </div>
            </div>
        </footer>
    );
}

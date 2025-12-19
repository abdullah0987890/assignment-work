"use client";

import { motion } from "framer-motion";
import { Link } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { name: "Marketplace", href: "/marketplace" },
    { name: "How it Works", href: "/how-it-works" },
    { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    // In a real app, use a scroll listener to toggle isScrolled
    // For now, we'll just style it as floating always

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
        >
            <div className="glass-card rounded-full px-6 py-3 flex items-center justify-between gap-8 md:gap-16 w-full max-w-5xl">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-purple-600 flex items-center justify-center shadow-glow">
                        <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">
                        AssignPro<span className="text-electric-blue">.</span>
                    </span>
                </div>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-blue transition-all group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
                        Log In
                    </button>
                    <button className="bg-electric-blue hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-glow transition-all hover:scale-105 active:scale-95">
                        Get Started
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}

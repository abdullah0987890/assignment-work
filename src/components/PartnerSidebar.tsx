"use client";

import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Briefcase,
    MessageSquare,
    DollarSign,
    Settings,
    LogOut,
    PlusCircle
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const partnerLinks = [
    { name: "Overview", href: "/partner/dashboard", icon: LayoutDashboard },
    { name: "My Gigs", href: "/partner/gigs", icon: Briefcase },
    { name: "Create Gig", href: "/partner/create-gig", icon: PlusCircle },
    { name: "Messages", href: "/partner/chat", icon: MessageSquare },
    { name: "Earnings", href: "/partner/earnings", icon: DollarSign },
    { name: "Settings", href: "/partner/settings", icon: Settings },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function PartnerSidebar({ isOpen = true, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={`fixed left-0 top-0 bottom-0 w-64 bg-steel-gray border-r border-white/5 p-6 z-50 transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                } flex flex-col`}
        >
            <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-glow">
                        <span className="text-white font-bold text-lg">P</span>
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">
                        Partner<span className="text-purple-500">Pro</span>
                    </span>
                </div>
                {/* Mobile Close Button */}
                <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
                    <LogOut className="w-6 h-6 rotate-180" /> {/* Reusing LogOut as close icon for now or need import X */}
                </button>
            </div>

            <nav className="flex-1 space-y-1">
                {partnerLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative group ${isActive
                                ? "text-white bg-white/5 shadow-glass"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <link.icon className={`w-5 h-5 ${isActive ? "text-purple-500" : "group-hover:text-purple-500 transition-colors"}`} />
                            <span className="font-medium text-sm">{link.name}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activePartnerSidebar"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500 rounded-r-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-6 border-t border-white/5">
                <div className="flex items-center gap-3 mb-6 px-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
                    <div>
                        <p className="text-sm font-bold text-white">Sarah Writer</p>
                        <p className="text-xs text-gray-400">Partner Account</p>
                    </div>
                </div>
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all w-full text-left">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Log Out</span>
                </button>
            </div>
        </aside>
    );
}

"use client";

import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Users,
    Briefcase,
    ShieldCheck,
    DollarSign,
    Settings,
    LogOut,
    FileCheck
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const adminLinks = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Partners", href: "/admin/partners", icon: Briefcase },
    { name: "Gigs", href: "/admin/gigs", icon: FileCheck },
    { name: "Approvals", href: "/admin/approvals", icon: ShieldCheck },
    { name: "Financials", href: "/admin/financials", icon: DollarSign },
    { name: "Settings", href: "/admin/settings", icon: Settings },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function AdminSidebar({ isOpen = true, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={`fixed left-0 top-0 bottom-0 w-64 bg-steel-gray border-r border-white/5 p-6 z-50 transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                } flex flex-col`}
        >
            <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-glow">
                        <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">
                        Admin<span className="text-red-500">Panel</span>
                    </span>
                </div>
                {/* Mobile Close Button */}
                <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
                    <LogOut className="w-6 h-6 rotate-180" />
                </button>
            </div>

            <nav className="flex-1 space-y-1">
                {adminLinks.map((link) => {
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
                            <link.icon className={`w-5 h-5 ${isActive ? "text-red-500" : "group-hover:text-red-500 transition-colors"}`} />
                            <span className="font-medium text-sm">{link.name}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeAdminSidebar"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-r-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-6 border-t border-white/5">
                <div className="flex items-center gap-3 mb-6 px-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-500 to-orange-500" />
                    <div>
                        <p className="text-sm font-bold text-white">Super Admin</p>
                        <p className="text-xs text-gray-400">System Manager</p>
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

"use client";

import PartnerSidebar from "@/components/PartnerSidebar";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function PartnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-steel-gray">
            {/* Mobile Header */}
            <div className="lg:hidden p-4 flex items-center justify-between bg-white/5 border-b border-white/5 sticky top-0 z-30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <button onClick={() => setSidebarOpen(true)} className="text-white p-2 -ml-2 hover:bg-white/5 rounded-lg">
                        <Menu className="w-6 h-6" />
                    </button>
                    <span className="font-bold text-white text-lg">PartnerPro</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
            </div>

            <PartnerSidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <div className="lg:pl-64 min-h-screen transition-all">
                <main className="p-4 md:p-8 max-w-7xl mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

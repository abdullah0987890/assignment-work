"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { Bell, Lock, User, Mail, CreditCard, LogOut, Briefcase } from "lucide-react";
import { useState } from "react";

export default function PartnerSettingsPage() {
    const [activeTab, setActiveTab] = useState("Profile");

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your partner profile and preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Tabs */}
                <div className="space-y-2 lg:col-span-1">
                    {[
                        { name: "Profile", icon: User },
                        { name: "Professional", icon: Briefcase },
                        { name: "Security", icon: Lock },
                        { name: "Notifications", icon: Bell },
                        { name: "Payouts", icon: CreditCard },
                    ].map((tab) => (
                        <button
                            key={tab.name}
                            onClick={() => setActiveTab(tab.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === tab.name
                                    ? "bg-purple-600 text-white shadow-glow"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.name}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-3 glass-card p-8 rounded-3xl"
                >
                    <h2 className="text-xl font-bold text-white mb-6">{activeTab} Settings</h2>

                    {activeTab === "Profile" && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white">
                                    SW
                                </div>
                                <div>
                                    <Button variant="outline" size="sm" className="mb-2">Change Avatar</Button>
                                    <p className="text-xs text-gray-500">JPG, GIF or PNG. Max 1MB.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                                    <Input defaultValue="Sarah" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                                    <Input defaultValue="Writer" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <Input defaultValue="sarah@example.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
                                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 h-32 resize-none" defaultValue="Professional academic writer with 5+ years of experience." />
                            </div>

                            <div className="pt-4">
                                <Button className="bg-purple-600 hover:bg-purple-700">Save Changes</Button>
                            </div>
                        </div>
                    )}

                    {/* Logic for other tabs would go here, simplified for brevity */}
                    {activeTab !== "Profile" && (
                        <div className="text-center py-10 text-gray-500">
                            <p>Settings for {activeTab} will appear here.</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

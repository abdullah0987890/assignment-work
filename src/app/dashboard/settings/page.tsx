"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { Bell, Lock, User, Mail, CreditCard, LogOut } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("Profile");

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your account preferences and profile.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Tabs */}
                <div className="space-y-2 lg:col-span-1">
                    {[
                        { name: "Profile", icon: User },
                        { name: "Security", icon: Lock },
                        { name: "Notifications", icon: Bell },
                        { name: "Billing", icon: CreditCard },
                    ].map((tab) => (
                        <button
                            key={tab.name}
                            onClick={() => setActiveTab(tab.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === tab.name
                                    ? "bg-electric-blue text-white shadow-glow"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.name}
                        </button>
                    ))}
                    <div className="pt-4 border-t border-white/5 mt-4">
                        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all font-medium text-sm">
                            <LogOut className="w-4 h-4" />
                            Delete Account
                        </button>
                    </div>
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
                                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-bold text-white">
                                    JD
                                </div>
                                <div>
                                    <Button variant="outline" size="sm" className="mb-2">Change Avatar</Button>
                                    <p className="text-xs text-gray-500">JPG, GIF or PNG. Max 1MB.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                                    <Input defaultValue="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                                    <Input defaultValue="Doe" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                    <Input defaultValue="john.doe@example.com" className="pl-10" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
                                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-electric-blue/50 h-32 resize-none" placeholder="Tell us about yourself..." />
                            </div>

                            <div className="pt-4">
                                <Button>Save Changes</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === "Security" && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Current Password</label>
                                <Input type="password" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">New Password</label>
                                <Input type="password" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Confirm New Password</label>
                                <Input type="password" />
                            </div>
                            <div className="pt-4">
                                <Button>Update Password</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === "Notifications" && (
                        <div className="space-y-4">
                            {[
                                "Email me when a gig is completed",
                                "Email me when I receive a message",
                                "Email me about special offers",
                                "Push notifications on mobile"
                            ].map((setting, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                    <span className="text-sm text-gray-300">{setting}</span>
                                    <div className="w-11 h-6 bg-electric-blue rounded-full relative cursor-pointer">
                                        <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

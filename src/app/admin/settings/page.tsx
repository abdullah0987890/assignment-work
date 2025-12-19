"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { Shield, Lock, Bell, Server, Globe } from "lucide-react";
import { useState } from "react";

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState("General");

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">System Settings</h1>
                <p className="text-gray-400">Configure global platform settings.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Tabs */}
                <div className="space-y-2 lg:col-span-1">
                    {[
                        { name: "General", icon: Globe },
                        { name: "Security", icon: Shield },
                        { name: "Server", icon: Server },
                        { name: "Notifications", icon: Bell },
                    ].map((tab) => (
                        <button
                            key={tab.name}
                            onClick={() => setActiveTab(tab.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === tab.name
                                ? "bg-red-500 text-white shadow-glow"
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
                    <h2 className="text-xl font-bold text-white mb-6">{activeTab} Configuration</h2>

                    {activeTab === "General" && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Platform Name</label>
                                    <Input defaultValue="AssignPro Marketplace" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Support Email</label>
                                    <Input defaultValue="support@assignpro.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Default Currency</label>
                                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500/50">
                                        <option>PKR (Rs.)</option>
                                        <option>USD ($)</option>
                                        <option>EUR (€)</option>
                                        <option>GBP (£)</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4">
                                <Button className="bg-red-500 hover:bg-red-600">Save System Settings</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === "Security" && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="text-white font-medium">Maintenance Mode</p>
                                    <p className="text-xs text-gray-500">Disable platform access for users</p>
                                </div>
                                <div className="w-11 h-6 bg-gray-600 rounded-full relative cursor-pointer">
                                    <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="text-white font-medium">Require Email Verification</p>
                                    <p className="text-xs text-gray-500">For new user registrations</p>
                                </div>
                                <div className="w-11 h-6 bg-red-500 rounded-full relative cursor-pointer">
                                    <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Server" && (
                        <div className="text-center py-10">
                            <Server className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                            <p className="text-gray-500">Server logs and health status would appear here.</p>
                        </div>
                    )}

                    {activeTab === "Notifications" && (
                        <div className="text-center py-10">
                            <Bell className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                            <p className="text-gray-500">System-wide notification templates.</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

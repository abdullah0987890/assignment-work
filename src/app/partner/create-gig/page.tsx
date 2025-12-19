"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, Trash, Upload } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CreateGigPage() {
    const [packages, setPackages] = useState([
        { name: "Basic", price: "", delivery: "" },
        { name: "Standard", price: "", delivery: "" },
        { name: "Premium", price: "", delivery: "" }
    ]);

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <Link href="/partner/dashboard" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
            </Link>

            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-white">Create New Gig</h1>
                <Button variant="outline" size="sm">Save Draft</Button>
            </div>

            <div className="space-y-8">
                {/* 1. Basic Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8 rounded-3xl"
                >
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">1</span>
                        Basic Information
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Gig Title</label>
                            <Input placeholder="I will do..." className="text-lg" />
                            <p className="text-xs text-gray-500 mt-2">Describe your service clearly (max 80 chars)</p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                                <select className="flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:ring-2 focus:ring-purple-500/50 outline-none">
                                    <option>Essay Writing</option>
                                    <option>Research Paper</option>
                                    <option>Case Study</option>
                                    <option>Dissertation</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                                <Input placeholder="e.g. History, Biology..." />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Pricing Packages */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-8 rounded-3xl"
                >
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">2</span>
                        Pricing Packages
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {packages.map((pkg, i) => (
                            <div key={pkg.name} className="bg-white/5 border border-white/5 rounded-2xl p-4 hover:border-purple-500/30 transition-colors">
                                <p className="font-bold text-white mb-4 text-center border-b border-white/5 pb-2">{pkg.name}</p>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs text-gray-500 mb-1 block">Description</label>
                                        <textarea
                                            className="w-full h-20 bg-black/20 rounded-lg p-2 text-sm text-gray-300 resize-none outline-none focus:ring-1 focus:ring-purple-500/50"
                                            placeholder={`Describe ${pkg.name} details...`}
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-gray-500 mb-1 block">Delivery Time</label>
                                        <select className="w-full bg-black/20 rounded-lg p-2 text-sm text-white outline-none">
                                            <option>1 Day</option>
                                            <option>2 Days</option>
                                            <option>3 Days</option>
                                            <option>7 Days</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs text-gray-500 mb-1 block">Price (PKR)</label>
                                        <Input type="number" placeholder="0" className="bg-black/20 h-10" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* 3. Media */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-8 rounded-3xl"
                >
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">3</span>
                        Gallery
                    </h2>

                    <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer">
                        <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Upload className="w-8 h-8 text-purple-500" />
                        </div>
                        <p className="font-medium text-white mb-1">Drag & Drop Images</p>
                        <p className="text-sm text-gray-500">or click to browse (Max 3 images)</p>
                    </div>
                </motion.div>

                <div className="flex justify-end pt-4">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-glow px-8">
                        Publish Gig
                    </Button>
                </div>
            </div>
        </div>
    );
}

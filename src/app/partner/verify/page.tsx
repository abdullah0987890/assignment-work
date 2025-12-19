"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, ShieldCheck, Upload } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function PublicationFeePage() {
    const [file, setFile] = useState<File | null>(null);

    return (
        <div className="max-w-3xl mx-auto">
            <Link href="/partner/dashboard" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left: Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="glass-card p-6 rounded-3xl">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                            <ShieldCheck className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Become a Verified Partner</h1>
                        <p className="text-gray-400 mb-6">
                            To maintain quality service, we require a one-time verification fee.
                            This grants you unlimited gig uploads and premium visibility.
                        </p>

                        <ul className="space-y-3">
                            {[
                                "Unlimited Gig Publishing",
                                "Verified Partner Badge",
                                "Priority Support",
                                "Lower Platform Fees"
                            ].map(feature => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="glass-card p-6 rounded-3xl border-purple-500/30">
                        <p className="text-sm text-gray-400 mb-1">One-time Fee</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-white">Rs. 5,000</span>
                            <span className="text-sm text-gray-500">Lifetime Access</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Upload */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-8 rounded-3xl"
                >
                    <h2 className="text-xl font-bold text-white mb-6">Upload Payment Proof</h2>

                    <form className="space-y-6">
                        <div className="bg-white/5 rounded-xl p-4 mb-6">
                            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Transfer to</p>
                            <p className="font-mono text-electric-blue">0x1234...abcd</p>
                            <p className="text-xs text-gray-500 mt-1">Bank: US Bank • Acct: 987654321</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Transaction ID</label>
                            <Input placeholder="Enter Ref Number" />
                        </div>

                        <div className={`border-2 border-dashed border-white/10 rounded-xl p-8 text-center transition-all ${file ? 'bg-purple-500/10 border-purple-500/50' : 'hover:bg-white/5 hover:border-white/20'}`}>
                            <input
                                type="file"
                                id="proof-upload"
                                className="hidden"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                            />
                            <label htmlFor="proof-upload" className="cursor-pointer">
                                {file ? (
                                    <div className="flex items-center justify-center gap-2 text-purple-400">
                                        <CheckCircle2 className="w-5 h-5" />
                                        <span className="font-medium truncate">{file.name}</span>
                                    </div>
                                ) : (
                                    <div className="text-gray-400">
                                        <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                        <p className="text-sm font-medium text-white mb-1">Upload Receipt</p>
                                    </div>
                                )}
                            </label>
                        </div>

                        <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 shadow-glow">
                            Submit Verification
                        </Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

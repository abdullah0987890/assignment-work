"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
    const [role, setRole] = useState<"user" | "partner">("user");

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-steel-gray">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-card w-full max-w-lg p-8 rounded-3xl relative z-10"
            >
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-4">
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-purple-600 flex items-center justify-center shadow-glow">
                                <span className="text-white font-bold text-lg">A</span>
                            </div>
                            <span className="text-white font-bold text-xl tracking-tight">AssignPro.</span>
                        </div>
                    </Link>
                    <h2 className="text-2xl font-bold text-white mb-2">Create Account</h2>
                    <p className="text-gray-400 text-sm">Join the premium marketplace</p>
                </div>

                {/* Role Selection */}
                <div className="flex gap-4 mb-8 bg-white/5 p-1 rounded-2xl border border-white/10">
                    <button
                        onClick={() => setRole("user")}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${role === "user"
                            ? "bg-electric-blue text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                            }`}
                    >
                        {role === "user" && <Check className="w-4 h-4" />}
                        I need services
                    </button>
                    <button
                        onClick={() => setRole("partner")}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${role === "partner"
                            ? "bg-purple-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                            }`}
                    >
                        {role === "partner" && <Check className="w-4 h-4" />}
                        I&apos;m a Partner
                    </button>
                </div>

                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="First Name" placeholder="John" />
                        <Input label="Last Name" placeholder="Doe" />
                    </div>
                    <Input label="Email Address" type="email" placeholder="john@example.com" />
                    <Input label="Password" type="password" placeholder="Create a password" />

                    <Button className={`w-full h-12 text-base mt-2 ${role === 'partner' ? 'bg-purple-600 hover:bg-purple-700 shadow-[0_0_20px_rgba(147,51,234,0.4)]' : ''}`}>
                        Create Account
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-400 text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="text-electric-blue font-semibold hover:text-blue-400 transition-colors">
                            Sign In
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

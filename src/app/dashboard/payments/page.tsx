"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Copy, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ManualPaymentPage() {
    const [copied, setCopied] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    const handleCopy = () => {
        navigator.clipboard.writeText("0x123...abc"); // Mock wallet/bank details
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/dashboard" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 rounded-3xl"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-electric-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Upload className="w-8 h-8 text-electric-blue" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Manual Payment Verification</h1>
                    <p className="text-gray-400 text-sm">Please transfer the amount and upload your transaction proof.</p>
                </div>

                {/* Payment Details Box */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <CheckCircle2 className="w-32 h-32" />
                    </div>

                    <p className="text-sm text-gray-400 mb-2">Total Amount Due</p>
                    <p className="text-3xl font-bold text-white mb-6">Rs. 8,500</p>

                    <div className="space-y-4">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Bank Transfer Details</p>
                            <div className="flex items-center gap-2">
                                <code className="bg-black/30 px-3 py-2 rounded-lg text-electric-blue font-mono flex-1">
                                    1234-5678-9012-3456 (Bank of America)
                                </code>
                                <button
                                    onClick={handleCopy}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white"
                                    title="Copy"
                                >
                                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Upload Section */}
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Transaction ID</label>
                        <Input placeholder="Enter transaction reference number" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Upload Screenshot / Receipt</label>
                        <div className={`border-2 border-dashed border-white/10 rounded-xl p-8 text-center transition-all ${file ? 'bg-electric-blue/10 border-electric-blue/50' : 'hover:bg-white/5 hover:border-white/20'}`}>
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                accept="image/*,application/pdf"
                                onChange={handleFileChange}
                            />
                            <label htmlFor="file-upload" className="cursor-pointer">
                                {file ? (
                                    <div className="flex items-center justify-center gap-2 text-electric-blue">
                                        <CheckCircle2 className="w-5 h-5" />
                                        <span className="font-medium truncate max-w-[200px]">{file.name}</span>
                                    </div>
                                ) : (
                                    <div className="text-gray-400">
                                        <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                        <p className="text-sm font-medium text-white mb-1">Click to upload</p>
                                        <p className="text-xs">PNG, JPG or PDF (max. 5MB)</p>
                                    </div>
                                )}
                            </label>
                        </div>
                    </div>

                    <Button className="w-full h-12 text-base shadow-glow mt-2">
                        Submit Payment for Approval
                    </Button>
                </form>
            </motion.div>
        </div>
    );
}

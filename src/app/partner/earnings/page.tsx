"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, DollarSign, Wallet } from "lucide-react";

export default function EarningsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Earnings</h1>
                <p className="text-gray-400">Track your revenue and withdrawals.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8 rounded-3xl lg:col-span-2 flex flex-col justify-between relative overflow-hidden"
                >
                    <div className="absolute right-0 top-0 p-8 opacity-10">
                        <DollarSign className="w-48 h-48 text-green-500" />
                    </div>

                    <div>
                        <p className="text-gray-400 font-medium mb-1">Available for Withdrawal</p>
                        <h2 className="text-5xl font-bold text-white mb-6">Rs. 320,000</h2>
                        <div className="flex gap-4">
                            <Button className="bg-green-600 hover:bg-green-700 shadow-glow-green px-8">
                                Withdraw Now
                            </Button>
                            <Button variant="outline">View Statement</Button>
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-3 gap-6">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Pending Clearance</p>
                            <p className="text-xl font-bold text-white">Rs. 45,000</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Avg. Selling Price</p>
                            <p className="text-xl font-bold text-white">Rs. 8,500</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Total Earned</p>
                            <p className="text-xl font-bold text-white">Rs. 3,500,000</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6 rounded-3xl"
                >
                    <h3 className="font-bold text-white mb-6">Transactions</h3>
                    <div className="space-y-4">
                        {[
                            { type: "Credit", desc: "Order #2049 Payment", amount: "+Rs. 8,500", date: "Today" },
                            { type: "Debit", desc: "Withdrawal to Bank", amount: "-Rs. 50,000", date: "Yesterday" },
                            { type: "Credit", desc: "Order #2040 Payment", amount: "+Rs. 12,000", date: "Dec 08" },
                            { type: "Credit", desc: "Tip from Client", amount: "+Rs. 1,500", date: "Dec 08" },
                            { type: "Debit", desc: "Platform Fee", amount: "-Rs. 1,200", date: "Dec 07" },
                        ].map((tx, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'Credit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                        }`}>
                                        {tx.type === 'Credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">{tx.desc}</p>
                                        <p className="text-xs text-gray-500">{tx.date}</p>
                                    </div>
                                </div>
                                <span className={`font-bold text-sm ${tx.type === 'Credit' ? 'text-green-400' : 'text-white'}`}>
                                    {tx.amount}
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

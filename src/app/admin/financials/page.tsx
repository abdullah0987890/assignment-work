"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function FinancialsPage() {
    const [stats, setStats] = useState({
        revenue: 0,
        pending: 0,
        profit: 0
    });
    const [transactions, setTransactions] = useState<any[]>([]);

    useEffect(() => {
        fetchFinancials();
    }, []);

    const fetchFinancials = async () => {
        try {
            // Fetch Orders
            const { data: orders, error } = await supabase
                .from('orders')
                .select('id, amount, status, created_at, gig:gigs(title)')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (orders) {
                const completed = orders.filter(o => o.status === 'completed');
                const pending = orders.filter(o => o.status === 'pending' || o.status === 'in_progress'); // Assuming in_progress funds are held

                const revenue = completed.reduce((acc, curr) => acc + Number(curr.amount), 0);
                const pendingAmount = pending.reduce((acc, curr) => acc + Number(curr.amount), 0);
                const profit = revenue * 0.15; // Assuming 15% platform fee

                setStats({
                    revenue,
                    pending: pendingAmount,
                    profit
                });

                // Mock txn list from orders
                setTransactions(completed.slice(0, 10).map(o => ({
                    desc: `Order Payment #${o.id}`,
                    date: new Date(o.created_at).toLocaleDateString(),
                    status: 'Completed',
                    amount: `+Rs. ${Number(o.amount).toLocaleString()}`,
                    type: 'in'
                })));
            }
        } catch (error) {
            console.error("Error fetching financials:", error);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Financial Overview</h1>
                <p className="text-gray-400">Monitor platform revenue and cash flow.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Total Platform Revenue", value: `Rs. ${stats.revenue.toLocaleString()}`, sub: "Lifetime Gross Volume", color: "text-green-500" },
                    { label: "Pending Payouts", value: `Rs. ${stats.pending.toLocaleString()}`, sub: "Held in escrow", color: "text-orange-500" },
                    { label: "Net Profit (Est. 15%)", value: `Rs. ${stats.profit.toLocaleString()}`, sub: "Platform Fees", color: "text-blue-500" },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 rounded-2xl"
                    >
                        <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
                        <h2 className={`text-3xl font-bold mb-2 ${stat.color}`}>{stat.value}</h2>
                        <p className="text-xs text-gray-500">{stat.sub}</p>
                    </motion.div>
                ))}
            </div>

            <div className="glass-card rounded-2xl p-6">
                <h3 className="font-bold text-white mb-6">Recent Transactions</h3>
                <div className="space-y-0">
                    <div className="grid grid-cols-5 text-xs text-gray-500 uppercase tracking-wider mb-4 px-4 font-medium">
                        <div className="col-span-2">Description</div>
                        <div>Date</div>
                        <div>Status</div>
                        <div className="text-right">Amount</div>
                    </div>
                    {transactions.length === 0 ? (
                        <div className="text-center py-10 text-gray-500">No transactions yet.</div>
                    ) : (
                        transactions.map((tx, i) => (
                            <div key={i} className="grid grid-cols-5 items-center p-4 rounded-xl hover:bg-white/5 transition-colors border-t border-white/5">
                                <div className="col-span-2 font-medium text-white">{tx.desc}</div>
                                <div className="text-sm text-gray-400">{tx.date}</div>
                                <div>
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${tx.status === 'Completed' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                                        }`}>
                                        {tx.status}
                                    </span>
                                </div>
                                <div className={`text-right font-bold ${tx.type === 'in' ? 'text-green-500' : 'text-white'}`}>
                                    {tx.amount}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

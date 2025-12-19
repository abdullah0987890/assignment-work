"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Check, X, ShieldCheck, DollarSign, Eye, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface ApprovalItem {
    id: number;
    type: string;
    user: string;
    amount: string;
    date: string;
    status: string;
    txId: string;
}

export default function ApprovalsPage() {
    const [approvals, setApprovals] = useState<ApprovalItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApprovals();

        const channel = supabase
            .channel('approvals')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
                fetchApprovals();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchApprovals = async () => {
        try {
            // Fetch 'pending' orders to simulate approvals
            // In a real app we might have a separate 'withdrawals' or 'payments' table
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    id, amount, status, created_at,
                    client:profiles!client_id(full_name)
                `)
                .eq('status', 'pending')
                .order('created_at', { ascending: false });

            if (error) throw error;

            const mappedData = data?.map(order => {
                const clientData = Array.isArray(order.client) ? order.client[0] : order.client;
                return {
                    id: order.id,
                    type: "Order Payment",
                    user: clientData?.full_name || "Unknown User",
                    amount: `Rs. ${Number(order.amount).toLocaleString()}`,
                    date: new Date(order.created_at).toLocaleString(),
                    status: order.status,
                    txId: `ORD-${order.id}`
                };
            }) || [];

            setApprovals(mappedData);
        } catch (error) {
            console.error("Error fetching approvals:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id: number, action: 'approve' | 'reject') => {
        try {
            const newStatus = action === 'approve' ? 'in_progress' : 'cancelled';
            const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', id);

            if (error) throw error;

            // Optimistic update
            setApprovals(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            console.error(`Error ${action}ing order:`, error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Payment Approvals</h1>
                    <p className="text-gray-400">Review and verify pending transaction proofs.</p>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span className="text-sm font-medium text-white">{approvals.length} Pending</span>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading approvals...</div>
                ) : approvals.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-600">
                            <Check className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">All Caught Up!</h3>
                        <p className="text-gray-500">There are no pending approvals at the moment.</p>
                    </div>
                ) : (
                    approvals.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6"
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.type === 'Partnership Fee' ? 'bg-purple-500/10 text-purple-500' : 'bg-blue-500/10 text-blue-500'
                                }`}>
                                {item.type === 'Partnership Fee' ? <ShieldCheck className="w-7 h-7" /> : <DollarSign className="w-7 h-7" />}
                            </div>

                            {/* Info */}
                            <div className="flex-1 text-center md:text-left">
                                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                                    <h3 className="text-lg font-bold text-white">{item.type}</h3>
                                    <span className="hidden md:inline text-gray-600">•</span>
                                    <span className="text-electric-blue font-mono text-sm">{item.txId}</span>
                                </div>
                                <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm text-gray-400">
                                    <span className="flex items-center gap-1 justify-center md:justify-start">
                                        <Clock className="w-3 h-3" /> {item.date}
                                    </span>
                                    <span className="flex items-center gap-1 justify-center md:justify-start">User: <b className="text-gray-300">{item.user}</b></span>
                                </div>
                            </div>

                            {/* Amount */}
                            <div className="text-center">
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Amount</p>
                                <p className="text-2xl font-bold text-white">{item.amount}</p>
                            </div>

                            {/* Proof */}
                            <div className="flex flex-col gap-2 min-w-[140px]">
                                <Button variant="outline" size="sm" className="w-full border-white/10 hover:bg-white/5 text-gray-300">
                                    <Eye className="w-3 h-3 mr-2" /> View Proof
                                </Button>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 border-l border-white/10 pl-6 ml-2">
                                <button
                                    onClick={() => handleAction(item.id, 'reject')}
                                    className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center"
                                    title="Reject"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => handleAction(item.id, 'approve')}
                                    className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all flex items-center justify-center shadow-glow-green"
                                    title="Approve"
                                >
                                    <Check className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}

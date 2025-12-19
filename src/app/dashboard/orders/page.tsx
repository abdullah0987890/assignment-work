"use client";

import { motion } from "framer-motion";
import { FileText, Search, MoreHorizontal } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface Order {
    id: number;
    amount: number;
    status: string;
    created_at: string;
    gig?: {
        title: string;
    };
    partner?: {
        full_name: string;
    }
}

export default function MyOrdersPage() {
    const [filter, setFilter] = useState("All");
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();

        const channel = supabase
            .channel('my_orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
                fetchOrders();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchOrders = async () => {
        try {
            const { data: ordersData, error } = await supabase
                .from('orders')
                .select(`
                    id, amount, status, created_at,
                    gig:gigs(title),
                    partner:profiles!partner_id(full_name)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (ordersData) {
                const formattedOrders = ordersData.map((order: any) => ({
                    ...order,
                    gig: Array.isArray(order.gig) ? order.gig[0] : order.gig,
                    partner: Array.isArray(order.partner) ? order.partner[0] : order.partner
                }));
                setOrders(formattedOrders);
            }
        } catch (err) {
            console.error("Error fetching orders:", err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return "text-green-500 bg-green-500/10";
            case 'in_progress': return "text-blue-500 bg-blue-500/10";
            case 'cancelled': return "text-red-500 bg-red-500/10";
            default: return "text-orange-500 bg-orange-500/10";
        }
    };

    const filteredOrders = orders.filter(order =>
        filter === "All" || order.status === filter.toLowerCase().replace(' ', '_')
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Orders</h1>
                    <p className="text-gray-400">Track and manage your service requests.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            placeholder="Search orders..."
                            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-electric-blue/50 w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-white/5">
                {["All", "In Progress", "Completed", "Cancelled"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filter === tab ? "bg-electric-blue text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-white/5 uppercase font-medium text-xs tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Service</th>
                                <th className="px-6 py-4">Partner</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-4">Loading orders...</td>
                                </tr>
                            ) : filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-4">No orders found.</td>
                                </tr>
                            ) : (
                                filteredOrders.map((order, i) => (
                                    <motion.tr
                                        key={order.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 font-medium text-white">#{order.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                                                    <FileText className="w-4 h-4 text-gray-400" />
                                                </div>
                                                <span className="font-medium text-gray-300">{order.gig?.title || "Service"}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{order.partner?.full_name || "Unknown"}</td>
                                        <td className="px-6 py-4">{new Date(order.created_at).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 font-bold text-white">Rs. {Number(order.amount).toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                                {order.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, FileText, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Order {
    id: number;
    amount: number;
    status: string;
    description?: string; // or service name if joined
    gig?: {
        title: string;
    }
}

export default function DashboardPage() {
    const [stats, setStats] = useState({
        activeOrders: 0,
        pendingApprovals: 0,
        totalSpent: 0
    });
    const [recentOrders, setRecentOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();

        // Subscribe to Orders
        const channel = supabase
            .channel('dashboard_orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
                fetchDashboardData();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch Orders
            const { data: orders, error } = await supabase
                .from('orders')
                .select(`
                    id, amount, status,
                    gig:gigs(title)
                `)
                .order('created_at', { ascending: false })
                .limit(5);

            if (error) throw error;

            if (orders) {
                const formattedOrders = orders.map((o: any) => ({
                    ...o,
                    gig: Array.isArray(o.gig) ? o.gig[0] : o.gig
                }));

                const active = formattedOrders.filter((o: any) => o.status === 'in_progress').length;
                const pending = formattedOrders.filter((o: any) => o.status === 'pending').length;
                const total = formattedOrders.reduce((acc: number, curr: any) => acc + Number(curr.amount), 0);

                setStats({
                    activeOrders: active,
                    pendingApprovals: pending,
                    totalSpent: total
                });
                setRecentOrders(formattedOrders);
            }
        } catch (err) {
            console.error("Error fetching dashboard data:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-gray-400">Welcome back, here's what's happening today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Active Orders", value: stats.activeOrders.toString(), icon: ShoppingBag, color: "text-blue-500" },
                    { label: "Pending Approvals", value: stats.pendingApprovals.toString(), icon: Clock, color: "text-orange-500" },
                    { label: "Total Spent", value: `Rs. ${stats.totalSpent.toLocaleString()}`, icon: FileText, color: "text-green-500" },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 rounded-2xl flex items-center justify-between group"
                    >
                        <div>
                            <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
                            <h2 className="text-3xl font-bold text-white">{stat.value}</h2>
                        </div>
                        <div className={`p-4 rounded-xl bg-white/5 ${stat.color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Recent Orders Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-2xl overflow-hidden p-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Recent Orders</h3>
                    <button className="text-sm text-electric-blue hover:text-white transition-colors flex items-center gap-1">
                        View All <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-white/5 uppercase font-medium text-xs tracking-wider">
                            <tr>
                                <th className="px-6 py-4 rounded-l-xl">Order ID</th>
                                <th className="px-6 py-4">Service</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4 rounded-r-xl">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-4">Loading orders...</td>
                                </tr>
                            ) : recentOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-4">No recent orders found.</td>
                                </tr>
                            ) : (
                                recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-medium text-white">#{order.id}</td>
                                        <td className="px-6 py-4">{order.gig?.title || "Custom Order"}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.status === "completed" ? "bg-green-500/10 text-green-500" :
                                                order.status === "in_progress" ? "bg-blue-500/10 text-blue-500" :
                                                    "bg-yellow-500/10 text-yellow-500"
                                                }`}>
                                                {order.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-white">Rs. {Number(order.amount).toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <button className="text-electric-blue hover:text-white transition-colors">Details</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}

"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, DollarSign, Eye, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PartnerDashboardPage() {
    const isVerified = true; // Assuming verified for now as auth isn't fully set
    const [stats, setStats] = useState({
        earnings: 0,
        activeOrders: 0,
        completedOrders: 0,
        views: 3200 // Mock for now as we don't track views yet
    });
    interface ActiveOrder {
        id: number;
        amount: number;
        status: string;
        created_at: string;
        gig?: { title: string };
        client?: { full_name: string };
    }

    const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([]);

    useEffect(() => {
        fetchDashboardData();

        const channel = supabase
            .channel('partner_dashboard')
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
            // Fetch Orders where partner_id matches current user. 
            // Since we don't have full auth context here, we fetch ALL orders for demo purposes 
            // or filter by a test ID if we had one. For now, fetching all 'in_progress' orders.

            const { data: orders, error } = await supabase
                .from('orders')
                .select(`
                    id, amount, status, created_at,
                    gig:gigs(title),
                    client:profiles!client_id(full_name)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (orders) {
                const formattedOrders = orders.map((o: any) => ({
                    ...o,
                    gig: Array.isArray(o.gig) ? o.gig[0] : o.gig,
                    client: Array.isArray(o.client) ? o.client[0] : o.client
                }));

                const active = formattedOrders.filter((o: any) => o.status === 'in_progress');
                const completed = formattedOrders.filter((o: any) => o.status === 'completed');

                const earnings = completed.reduce((acc: number, curr: any) => acc + Number(curr.amount), 0);

                setStats(prev => ({
                    ...prev,
                    earnings,
                    activeOrders: active.length,
                    completedOrders: completed.length
                }));
                setActiveOrders(active.slice(0, 3));
            }
        } catch (error) {
            console.error("Error fetching partner data:", error);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Partner Dashboard</h1>
                    <p className="text-gray-400">Manage your gigs, orders, and earnings.</p>
                </div>
                {!isVerified && (
                    <Link href="/partner/verify">
                        <Button className="bg-gradient-to-r from-red-500 to-orange-500 border-none animate-pulse">
                            <AlertCircle className="w-4 h-4 mr-2" />
                            Complete Verification to Publish Gigs
                        </Button>
                    </Link>
                )}
                {isVerified && (
                    <Link href="/partner/create-gig">
                        <Button className="bg-purple-600 hover:bg-purple-700">
                            Create New Gig
                        </Button>
                    </Link>
                )}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Net Earnings", value: `Rs. ${stats.earnings.toLocaleString()}`, icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
                    { label: "Active Orders", value: stats.activeOrders.toString(), icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Gig Views", value: "3.2k", icon: Eye, color: "text-purple-500", bg: "bg-purple-500/10" },
                    { label: "Completed Orders", value: stats.completedOrders.toString(), icon: CheckCircle2, color: "text-orange-500", bg: "bg-orange-500/10" },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 rounded-2xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className="text-xs font-medium text-green-400 flex items-center gap-1">
                                +12% <ArrowUpRight className="w-3 h-3" />
                            </span>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">{stat.value}</h2>
                            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 glass-card rounded-2xl overflow-hidden p-6"
                >
                    <h3 className="text-xl font-bold text-white mb-6">Active Orders</h3>
                    <div className="space-y-4">
                        {activeOrders.length === 0 ? (
                            <p className="text-gray-400 text-sm">No active orders at the moment.</p>
                        ) : (
                            activeOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-gray-700 overflow-hidden relative">
                                            {/* Placeholder for Gig Image */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-50" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm">{order.gig?.title || "Custom Order"}</h4>
                                            <p className="text-xs text-gray-400">Due in 2 days • Customer: {order.client?.full_name || "Client"}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-white mb-1">Rs. {Number(order.amount).toLocaleString()}</span>
                                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400">IN PROGRESS</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>

                {/* To Do List / Notifications */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card rounded-2xl p-6"
                >
                    <h3 className="text-xl font-bold text-white mb-6">Notifications</h3>
                    <div className="space-y-6 relative">
                        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-white/10" />

                        {[
                            { text: "New order received", time: "2h ago", type: "order" },
                            { text: "Payment released", time: "5h ago", type: "money" },
                            { text: "Account verification pending", time: "1d ago", type: "alert" },
                        ].map((notif, i) => (
                            <div key={i} className="relative flex items-start gap-4">
                                <div className={`relative z-10 w-10 h-10 rounded-full border-4 border-[#131b2e] flex items-center justify-center shrink-0 ${notif.type === 'money' ? 'bg-green-500' : notif.type === 'alert' ? 'bg-orange-500' : 'bg-blue-500'
                                    }`}>
                                    {notif.type === 'money' ? <DollarSign className="w-4 h-4 text-white" /> :
                                        notif.type === 'alert' ? <AlertCircle className="w-4 h-4 text-white" /> :
                                            <ShoppingBag className="w-4 h-4 text-white" />}
                                </div>
                                <div>
                                    <p className="text-sm text-gray-300 font-medium leading-tight mb-1">{notif.text}</p>
                                    <p className="text-xs text-gray-500">{notif.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

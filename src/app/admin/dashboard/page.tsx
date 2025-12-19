"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, DollarSign, Users, Briefcase, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboardPage() {
    const [stats, setStats] = useState({
        revenue: 0,
        users: 0,
        activePartners: 0,
        completedOrders: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Get Total Revenue (Sum of all completed order amounts)
            const { data: revenueData } = await supabase.from('orders').select('amount').eq('status', 'completed');
            const totalRevenue = revenueData?.reduce((acc, curr) => acc + Number(curr.amount), 0) || 0;

            // Get Total Users
            const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });

            // Get Active Partners (Profiles where role is partner) - Assuming 'partner' role or check verified status
            const { count: partnerCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'partner');

            // Get Completed Orders
            const { count: orderCount } = await supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed');

            setStats({
                revenue: totalRevenue,
                users: userCount || 0,
                activePartners: partnerCount || 0,
                completedOrders: orderCount || 0
            });
        } catch (error) {
            console.error("Error fetching admin stats:", error);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Platform Overview</h1>
                <p className="text-gray-400">System performance and key metrics.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Revenue", value: `Rs. ${stats.revenue.toLocaleString()}`, icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
                    { label: "Total Users", value: stats.users.toString(), icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Active Partners", value: stats.activePartners.toString(), icon: Briefcase, color: "text-purple-500", bg: "bg-purple-500/10" },
                    { label: "Completed Orders", value: stats.completedOrders.toString(), icon: FileText, color: "text-orange-500", bg: "bg-orange-500/10" },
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
                                Live <ArrowUpRight className="w-3 h-3" />
                            </span>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">{stat.value}</h2>
                            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pending Approvals */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card rounded-2xl p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-white">System Status</h3>
                    </div>

                    <div className="flex items-center justify-center py-10 text-gray-500">
                        <p>All systems operational. Advanced logs coming soon.</p>
                    </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card rounded-2xl p-6"
                >
                    <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                    <div className="space-y-6 relative">
                        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-white/10" />
                        <div className="relative flex items-start gap-4">
                            <div className={`relative z-10 w-4 h-4 mt-1 rounded-full border-2 border-[#131b2e] bg-green-500`} />
                            <div>
                                <p className="text-sm text-gray-300 font-medium leading-tight mb-1">System Connected to Supabase</p>
                                <p className="text-xs text-gray-500">Just now</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

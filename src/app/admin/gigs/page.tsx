"use client";

import { motion } from "framer-motion";
import { Search, Eye, Sparkles, AlertCircle, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Gig {
    id: number;
    title: string;
    price: number;
    category: string;
    status: string;
    partner?: {
        full_name: string;
    }
}

export default function GigsManagementPage() {
    const [gigs, setGigs] = useState<Gig[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGigs();

        const channel = supabase
            .channel('admin_gigs')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'gigs' }, () => {
                fetchGigs();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchGigs = async () => {
        try {
            const { data, error } = await supabase
                .from('gigs')
                .select(`
                    id, title, price, category, status,
                    partner:profiles(full_name)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (error) throw error;

            const formattedGigs = (data || []).map((gig: any) => ({
                ...gig,
                partner: Array.isArray(gig.partner) ? gig.partner[0] : gig.partner
            }));

            setGigs(formattedGigs);
        } catch (error) {
            console.error("Error fetching admin gigs:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id: number, status: string) => {
        try {
            const { error } = await supabase.from('gigs').update({ status }).eq('id', id);
            if (error) throw error;
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Gig Moderation</h1>
                    <p className="text-gray-400">Review, approve, and manage service listings.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        placeholder="Search gigs..."
                        className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64"
                    />
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 uppercase font-medium text-xs tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Service Details</th>
                            <th className="px-6 py-4">Partner</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {loading ? (
                            <tr><td colSpan={6} className="text-center py-8">Loading gigs...</td></tr>
                        ) : gigs.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-8">No gigs found.</td></tr>
                        ) : (
                            gigs.map((gig, i) => (
                                <motion.tr
                                    key={gig.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="hover:bg-white/5 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <p className="font-medium text-white line-clamp-1 max-w-[200px]">{gig.title}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{gig.partner?.full_name || "Unknown"}</td>
                                    <td className="px-6 py-4">{gig.category || "General"}</td>
                                    <td className="px-6 py-4 font-bold text-white">Rs. {Number(gig.price).toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${gig.status === 'active' ? 'bg-green-500/10 text-green-500' :
                                            gig.status === 'pending' ? 'bg-orange-500/10 text-orange-500' :
                                                'bg-red-500/10 text-red-500'
                                            }`}>
                                            {gig.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="View">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            {gig.status === 'pending' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(gig.id, 'active')}
                                                    className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-green-500 transition-colors" title="Approve"
                                                >
                                                    <Sparkles className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleStatusUpdate(gig.id, 'flagged')}
                                                className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-500 transition-colors" title="Flag/Remove"
                                            >
                                                <AlertCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

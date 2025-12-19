"use client";

import Navbar from "@/components/Navbar";
import GigCard from "@/components/GigCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

interface Gig {
    id: number;
    title: string;
    price: number;
    rating: number;
    delivery_time: string;
    status: string;
    image_url?: string;
    partner?: {
        full_name: string;
        avatar_url: string;
    };
}

export default function MarketplacePage() {
    const [gigs, setGigs] = useState<Gig[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGigs();

        // Real-time subscription
        const channel = supabase
            .channel('gigs')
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
                    *,
                    partner:profiles(full_name, avatar_url)
                `)
                .eq('status', 'active');

            if (error) throw error;
            setGigs(data || []);
        } catch (error) {
            console.error("Error fetching gigs:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-steel-gray pb-20">
            <Navbar />

            <div className="pt-32 px-4 max-w-7xl mx-auto">
                {/* Header & Search */}
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">Assignment Marketplace</h1>
                        <p className="text-gray-400">Premium writing services for your academic success</p>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                className="pl-10 bg-white/5 border-white/10"
                                placeholder="Search for writing services..."
                            />
                        </div>
                        <Button variant="glass" className="px-3">
                            <SlidersHorizontal className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Categories / Tags */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
                    {["All", "Essays", "Research Papers", "Dissertations", "Case Studies", "Editing", "Reports"].map((tag, i) => (
                        <button
                            key={tag}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${i === 0
                                ? "bg-electric-blue text-white shadow-glow"
                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading marketplace...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {gigs.map((gig, index) => (
                            <motion.div
                                key={gig.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <GigCard gig={{
                                    id: gig.id.toString(),
                                    title: gig.title,
                                    // Use a default gradient if no image_url or if image_url is a gradient class
                                    image: gig.image_url || "from-blue-600 to-purple-600",
                                    price: gig.price,
                                    rating: gig.rating || 0,
                                    deliveryTime: gig.delivery_time || "2 Days",
                                    partnerName: gig.partner?.full_name || "AssignPro Partner",
                                    partnerAvatar: gig.partner?.avatar_url || ""
                                }} />
                            </motion.div>
                        ))}
                        {gigs.length === 0 && (
                            <div className="col-span-full text-center py-10 text-gray-400">
                                No active gigs found. Please verify your connection or check back later.
                            </div>
                        )}
                    </div>
                )}
            </div>

        </main>
    );
}

"use client";

import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Check, Clock, Heart, Star, AlertCircle } from "lucide-react";
import { useState, useEffect, use } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

interface Package {
    name: string;
    price: number;
    desc: string;
    features: string[];
}

interface Gig {
    id: number;
    title: string;
    description: string;
    rating: number;
    price: number;
    delivery_time: string;
    category: string;
    packages: Package[];
    partner: {
        full_name: string;
        avatar_url: string;
        // Mock bio/level since it's not in basic profile schema yet
        role?: string;
    };
}

export default function GigDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [gig, setGig] = useState<Gig | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedPackage, setSelectedPackage] = useState(0);

    useEffect(() => {
        fetchGigDetails();
    }, [id]);

    const fetchGigDetails = async () => {
        try {
            const { data, error } = await supabase
                .from('gigs')
                .select(`
                    *,
                    partner:profiles(full_name, avatar_url)
                `)
                .eq('id', id)
                .single();

            if (error) throw error;
            setGig(data);
        } catch (error) {
            console.error("Error fetching gig details:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-steel-gray pb-20">
                <Navbar />
                <div className="pt-32 flex justify-center text-gray-400">Loading details...</div>
            </main>
        );
    }

    if (!gig) {
        return (
            <main className="min-h-screen bg-steel-gray pb-20">
                <Navbar />
                <div className="pt-32 flex flex-col items-center justify-center text-gray-400 gap-4">
                    <p>Gig not found.</p>
                    <Link href="/marketplace">
                        <Button variant="outline">Back to Marketplace</Button>
                    </Link>
                </div>
            </main>
        );
    }

    // Fallback if packages JSON is missing or empty
    const packages = gig.packages && gig.packages.length > 0 ? gig.packages : [
        {
            name: "Standard",
            price: gig.price,
            desc: gig.description?.slice(0, 50) + "...",
            features: ["Standard Service"]
        }
    ];

    return (
        <main className="min-h-screen bg-steel-gray pb-20">
            <Navbar />

            <div className="pt-32 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 rounded-3xl"
                    >
                        <h1 className="text-3xl font-bold text-white mb-4">{gig.title}</h1>
                        <div className="flex items-center gap-4 text-sm text-gray-300 mb-6">
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-bold text-white">{gig.rating}</span>
                                <span>(0 reviews)</span>
                            </div>
                            <span>|</span>
                            <span className="text-electric-blue">{gig.category || "General"}</span>
                        </div>

                        {/* Gallery Placeholder */}
                        <div className="w-full h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl mb-8 flex items-center justify-center text-gray-600">
                            <span className="text-lg">Gallery Image Placeholder</span>
                        </div>

                        <h2 className="text-xl font-bold text-white mb-4">About This Gig</h2>
                        <p className="text-gray-300 leading-relaxed mb-6 whitespace-pre-wrap">
                            {gig.description || "No description provided."}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-6 rounded-3xl flex items-start gap-6"
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-electric-blue to-purple-500 flex-shrink-0" />
                        {/* Avatar logic could go here */}
                        <div>
                            <h3 className="text-lg font-bold text-white">{gig.partner?.full_name || "Partner"}</h3>
                            <p className="text-electric-blue text-sm mb-2">Verified Partner</p>
                            <Button variant="outline" size="sm" className="mt-4">Contact Me</Button>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Pricing */}
                <div className="lg:col-span-1">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-6 rounded-3xl sticky top-32"
                    >
                        {packages.length > 1 && (
                            <div className="flex border-b border-white/10 mb-6">
                                {packages.map((pkg, index) => (
                                    <button
                                        key={pkg.name}
                                        onClick={() => setSelectedPackage(index)}
                                        className={`flex-1 pb-3 text-sm font-medium transition-all relative ${selectedPackage === index ? "text-white" : "text-gray-500 hover:text-gray-300"
                                            }`}
                                    >
                                        {pkg.name}
                                        {selectedPackage === index && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-electric-blue"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="mb-6">
                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="text-xl font-bold text-white">{packages[selectedPackage].name} Package</h3>
                                <span className="text-2xl font-bold text-white">Rs. {packages[selectedPackage].price.toLocaleString()}</span>
                            </div>
                            <p className="text-gray-400 text-sm mb-4">{packages[selectedPackage].desc}</p>

                            <div className="flex items-center gap-4 text-sm text-white font-medium mb-6">
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{gig.delivery_time} Delivery</span>
                                </div>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {packages[selectedPackage].features?.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                        <Check className="w-4 h-4 text-green-400" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button className="w-full mb-3" size="lg">Continue (Rs. {packages[selectedPackage].price.toLocaleString()})</Button>
                            <Button variant="ghost" className="w-full">Compare Packages</Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}

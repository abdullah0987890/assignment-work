"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Edit, Eye, MoreHorizontal, Plus, Star, Trash } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const MY_GIGS = [
    {
        id: 1,
        title: "I will write professional academic research papers",
        price: 3500,
        orders: 45,
        rating: 5.0,
        status: "Active",
        image: "from-blue-600 to-purple-600"
    },
    {
        id: 2,
        title: "I will edit and proofread your dissertation",
        price: 12000,
        orders: 12,
        rating: 4.8,
        status: "Active",
        image: "from-orange-500 to-red-500"
    },
    {
        id: 3,
        title: "I will solve advanced calculus problems",
        price: 2500,
        orders: 0,
        rating: 0,
        status: "Draft",
        image: "from-green-500 to-teal-500"
    },
];

export default function MyGigsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Gigs</h1>
                    <p className="text-gray-400">Manage your service offerings.</p>
                </div>
                <Link href="/partner/create-gig">
                    <Button className="bg-purple-600 hover:bg-purple-700 shadow-glow">
                        <Plus className="w-4 h-4 mr-2" /> Create New Gig
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MY_GIGS.map((gig, i) => (
                    <motion.div
                        key={gig.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card rounded-2xl overflow-hidden group"
                    >
                        <div className={`h-40 w-full bg-gradient-to-br ${gig.image} relative`}>
                            <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/40 backdrop-blur-md text-xs font-bold text-white">
                                {gig.status}
                            </div>
                        </div>

                        <div className="p-5">
                            <h3 className="font-bold text-white mb-2 leading-tight line-clamp-2 h-10">
                                {gig.title}
                            </h3>

                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-500" /> {gig.rating > 0 ? gig.rating : "New"}
                                </span>
                                <span>•</span>
                                <span>{gig.orders} Orders</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="font-bold text-white text-lg">
                                    Rs. {gig.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">Starting at</span>
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/5">
                                <button className="flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors" title="View">
                                    <Eye className="w-4 h-4" />
                                </button>
                                <button className="flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-electric-blue transition-colors" title="Edit">
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button className="flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-red-500 transition-colors" title="Delete">
                                    <Trash className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

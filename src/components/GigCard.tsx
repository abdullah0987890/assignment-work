"use client";

import { motion } from "framer-motion";
import { Star, Clock, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface GigProps {
    id: string;
    title: string;
    image: string;
    price: number;
    rating: number;
    deliveryTime: string;
    partnerName: string;
    partnerAvatar: string;
}

export default function GigCard({ gig }: { gig: GigProps }) {
    return (
        <Link href={`/marketplace/${gig.id}`}>
            <motion.div
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl overflow-hidden group relative cursor-pointer block h-full"
            >
                {/* Image Container */}
                <div className="relative h-48 w-full overflow-hidden">
                    {/* Using a gradient placeholder since we don't have real images yet, 
               but typically this would be next/image */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gig.image} group-hover:scale-105 transition-transform duration-500`} />

                    {/* Heart Icon */}
                    <button className="absolute top-3 right-3 p-2 rounded-full bg-black/20 hover:bg-white/20 backdrop-blur-md text-white transition-all opacity-0 group-hover:opacity-100">
                        <Heart className="w-4 h-4" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gray-600 overflow-hidden relative">
                                {/* Avatar Placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400" />
                            </div>
                            <span className="text-xs text-gray-300 font-medium">{gig.partnerName}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                            <span className="text-xs text-white font-bold">{gig.rating}</span>
                        </div>
                    </div>

                    <h3 className="text-white font-semibold text-lg leading-tight mb-3 line-clamp-2 group-hover:text-electric-blue transition-colors">
                        {gig.title}
                    </h3>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center gap-1 text-gray-400">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{gig.deliveryTime}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-gray-400 block">Starting at</span>
                            <span className="text-lg font-bold text-white">Rs. {gig.price.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}

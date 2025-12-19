"use client";

import { motion } from "framer-motion";
import { Search, Trash, UserCheck, ShieldOff, Star } from "lucide-react";

const PARTNERS = [
    { id: 1, name: "Sarah Writer", email: "sarah@example.com", earnings: "$12,450", status: "Verified", rating: 5.0 },
    { id: 2, name: "Math Genius", email: "math@example.com", earnings: "$5,200", status: "Verified", rating: 4.8 },
    { id: 3, name: "Newbie Dev", email: "new@example.com", earnings: "$0", status: "Pending", rating: 0 },
];

export default function PartnersManagementPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Partner Management</h1>
                    <p className="text-gray-400">Manage service providers and verifications.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        placeholder="Search partners..."
                        className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 w-64"
                    />
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 uppercase font-medium text-xs tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Partner</th>
                            <th className="px-6 py-4">Earnings</th>
                            <th className="px-6 py-4">Rating</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {PARTNERS.map((partner, i) => (
                            <motion.tr
                                key={partner.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="hover:bg-white/5 transition-colors"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center font-bold text-white">
                                            {partner.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">{partner.name}</p>
                                            <p className="text-xs text-gray-500">{partner.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono text-white">{partner.earnings}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {partner.rating}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${partner.status === 'Verified' ? 'bg-purple-500/10 text-purple-500' : 'bg-orange-500/10 text-orange-500'
                                        }`}>
                                        {partner.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Revoke Status">
                                            <ShieldOff className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors" title="Delete">
                                            <Trash className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

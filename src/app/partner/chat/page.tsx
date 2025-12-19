"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Send, Paperclip, MoreVertical, Search, Phone, Video } from "lucide-react";
import { useState } from "react";

// Mock Data - Partner View (Customers)
const CONVERSATIONS = [
    { id: 1, name: "John Doe", lastMessage: "Can you send the draft?", time: "5m ago", unread: 1, online: true },
    { id: 2, name: "Emily Student", lastMessage: "I need a revision.", time: "2h ago", unread: 0, online: false },
    { id: 3, name: "Mark Smith", lastMessage: "Order #2055 details attached.", time: "1d ago", unread: 0, online: false },
];

const MESSAGES = [
    { id: 1, sender: "John Doe", text: "Hi, I placed an order for the biology paper.", time: "09:00 AM", isMe: false },
    { id: 2, sender: "Me", text: "Hello John! Yes, I received it. I'll start working immediately.", time: "09:05 AM", isMe: true },
    { id: 3, sender: "John Doe", text: "Great. Please ensure APA formatting.", time: "09:10 AM", isMe: false },
    { id: 4, sender: "Me", text: "Absolutely. I'll follow all the guidelines.", time: "09:12 AM", isMe: true },
    { id: 5, sender: "John Doe", text: "Can you send the draft?", time: "09:30 AM", isMe: false },
];

export default function PartnerChatPage() {
    const [selectedChat, setSelectedChat] = useState<number | null>(1);
    const [newMessage, setNewMessage] = useState("");

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setNewMessage("");
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6 -mt-2">
            {/* Sidebar / Chat List */}
            <div className="w-80 flex flex-col glass-card rounded-2xl overflow-hidden shrink-0">
                <div className="p-4 border-b border-white/10">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                            placeholder="Search customers..."
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {CONVERSATIONS.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setSelectedChat(chat.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${selectedChat === chat.id
                                    ? "bg-purple-500/20 border border-purple-500/30"
                                    : "hover:bg-white/5 border border-transparent"
                                }`}
                        >
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-sm font-bold text-white">
                                    {chat.name.charAt(0)}
                                </div>
                                {chat.online && (
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#1a1f2e] rounded-full" />
                                )}
                            </div>
                            <div className="flex-1 text-left min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <span className={`text-sm font-medium truncate ${selectedChat === chat.id ? "text-white" : "text-gray-300"}`}>
                                        {chat.name}
                                    </span>
                                    <span className="text-xs text-gray-500 whitespace-nowrap ml-1">{chat.time}</span>
                                </div>
                                <p className={`text-xs truncate ${chat.unread > 0 ? "text-white font-medium" : "text-gray-500"}`}>
                                    {chat.lastMessage}
                                </p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-[10px] font-bold text-white">
                                    {chat.unread}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 glass-card rounded-2xl flex flex-col overflow-hidden relative">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
                />

                {selectedChat ? (
                    <>
                        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-md z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-sm font-bold text-white">
                                    {CONVERSATIONS.find(c => c.id === selectedChat)?.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">{CONVERSATIONS.find(c => c.id === selectedChat)?.name}</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                        <span className="text-xs text-gray-400">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                    <Phone className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                    <Video className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {MESSAGES.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
                                >
                                    <div className={`max-w-[70%] ${msg.isMe ? "bg-purple-600 text-white rounded-l-2xl rounded-tr-2xl" : "bg-white/10 text-gray-200 rounded-r-2xl rounded-tl-2xl"} p-4 shadow-lg`}>
                                        <p className="text-sm leading-relaxed">{msg.text}</p>
                                        <p className={`text-[10px] mt-1 text-right ${msg.isMe ? "text-purple-200" : "text-gray-500"}`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-4 bg-white/5 border-t border-white/10 z-10">
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <button type="button" className="p-3 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <input
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                                />
                                <Button type="submit" className="w-12 h-12 bg-purple-600 hover:bg-purple-700 rounded-xl flex items-center justify-center p-0">
                                    <Send className="w-5 h-5" />
                                </Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500">
                        Select a conversation to start chatting
                    </div>
                )}
            </div>
        </div>
    );
}

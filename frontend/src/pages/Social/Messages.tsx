import React, { useState, useEffect, useRef } from 'react';
import { Search, Send, MessageSquare, Phone, Video, Info, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface Thread {
    contact_id: number;
    username: string;
    last_message_at: string;
}

interface Message {
    id: number;
    sender_id: number;
    receiver_id: number;
    content: string;
    sender_name: string;
    created_at: string;
}

export const Messaging: React.FC = () => {
    const { user, token } = useAuth();
    const [threads, setThreads] = useState<Thread[]>([]);
    const [activeContact, setActiveContact] = useState<Thread | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoadingThreads, setIsLoadingThreads] = useState(true);
    const [isSending, setIsSending] = useState(false);

    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchThreads = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/messages/threads', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setThreads(data);
        } catch (error) {
            console.error('Threads fetch failed:', error);
        } finally {
            setIsLoadingThreads(false);
        }
    };

    const fetchMessages = async (contactId: number) => {
        try {
            const response = await fetch(`http://localhost:3001/api/messages/chat/${contactId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error('Messages fetch failed:', error);
        }
    };

    useEffect(() => {
        fetchThreads();
        const interval = setInterval(fetchThreads, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (activeContact) {
            fetchMessages(activeContact.contact_id);
            const interval = setInterval(() => fetchMessages(activeContact.contact_id), 3000);
            return () => clearInterval(interval);
        }
    }, [activeContact]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeContact || isSending) return;

        setIsSending(true);
        try {
            const response = await fetch('http://localhost:3001/api/messages/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    receiver_id: activeContact.contact_id,
                    content: newMessage
                })
            });
            if (response.ok) {
                setNewMessage('');
                fetchMessages(activeContact.contact_id);
            }
        } catch (error) {
            console.error('Send failed:', error);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="w-full max-w-7xl mx-auto h-[calc(100vh-12rem)] flex bg-slate-900/40 border border-white/5 rounded-[3rem] overflow-hidden backdrop-blur-xl animate-in fade-in duration-700">
            {/* THREADS LISTING (Left) */}
            <div className="w-80 border-r border-white/5 flex flex-col">
                <div className="p-8 border-b border-white/5 bg-slate-900/40">
                    <h2 className="text-xl font-black text-white uppercase tracking-tighter mb-6">Transmissions</h2>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search Visionaries..."
                            className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-xs font-bold text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-hide py-4 space-y-1">
                    {isLoadingThreads ? (
                        <div className="p-8 text-center text-slate-600 font-black text-[10px] uppercase tracking-widest animate-pulse">Syncing Threads...</div>
                    ) : threads.map((thread) => (
                        <div
                            key={thread.contact_id}
                            onClick={() => setActiveContact(thread)}
                            className={`px-8 py-5 flex items-center gap-4 cursor-pointer transition-all hover:bg-white/5 border-l-4 ${activeContact?.contact_id === thread.contact_id ? 'bg-white/5 border-cosmic-glow text-white' : 'border-transparent text-slate-500'}`}
                        >
                            <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center font-black text-cosmic-accent">
                                {thread.username.substring(0, 1)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-black truncate">{thread.username}</div>
                                <div className="text-[10px] font-bold uppercase tracking-tight text-slate-600">Active Node</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CHAT INTERFACE (Right) */}
            <div className="flex-1 flex flex-col bg-slate-950/20">
                {activeContact ? (
                    <>
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-900/40">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-black text-white">
                                    {activeContact.username.substring(0, 1)}
                                </div>
                                <div>
                                    <div className="text-sm font-black text-white">{activeContact.username}</div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                                        <span className="text-[10px] font-black text-slate-500 uppercase">Synchronized</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button className="p-2.5 hover:bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Phone size={18} /></button>
                                <button className="p-2.5 hover:bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Video size={18} /></button>
                                <button className="p-2.5 hover:bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Info size={18} /></button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex flex-col ${msg.sender_id === user?.id ? 'items-end' : 'items-start'}`}>
                                    <div className={`max-w-[70%] p-4 rounded-2xl text-sm font-medium ${msg.sender_id === user?.id
                                        ? 'bg-cosmic-glow text-slate-950 rounded-tr-none shadow-[0_0_20px_rgba(56,189,248,0.1)]'
                                        : 'bg-slate-800 text-white rounded-tl-none'}`}>
                                        {msg.content}
                                    </div>
                                    <span className="text-[9px] font-black text-slate-600 mt-2 uppercase tracking-tighter">
                                        {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            ))}
                            <div ref={scrollRef} />
                        </div>

                        <form onSubmit={handleSendMessage} className="p-8 border-t border-white/5 bg-slate-900/40">
                            <div className="flex gap-4">
                                <input
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder={`Transmit message to ${activeContact.username}...`}
                                    className="flex-1 bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-sm font-medium text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim() || isSending}
                                    className="px-8 bg-cosmic-glow text-slate-950 font-black rounded-2xl hover:scale-[1.05] active:scale-95 transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)] disabled:opacity-50"
                                >
                                    {isSending ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-20 text-center">
                        <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10">
                            <MessageSquare size={40} className="text-slate-700" />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Secure Communication Hub</h3>
                        <p className="text-slate-500 font-bold text-sm max-w-sm">Select a contact to initiate a secure encrypted transmission across the cosmic ecosystem.</p>
                        <div className="mt-8 flex gap-2">
                            <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-xl text-[10px] font-black uppercase text-purple-400">P2P Encrypted</div>
                            <div className="px-4 py-2 bg-cosmic-glow/10 border border-cosmic-glow/20 rounded-xl text-[10px] font-black uppercase text-cosmic-glow">Zero Latency</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

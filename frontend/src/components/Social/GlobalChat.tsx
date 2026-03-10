import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, X, Minimize2, Maximize2, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface Message {
    id: number;
    user_id: number;
    username: string;
    content: string;
    created_at: string;
}

export const GlobalChat: React.FC = () => {
    const { user, token } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchMessages = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/social/chat');
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error('Failed to fetch messages:', error);
        }
    };

    useEffect(() => {
        if (isOpen && !isMinimized) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 5000);
            return () => clearInterval(interval);
        }
    }, [isOpen, isMinimized]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user || isLoading) return;

        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:3001/api/social/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ content: newMessage })
            });

            if (response.ok) {
                setNewMessage('');
                fetchMessages();
            }
        } catch (error) {
            console.error('Failed to send message:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 w-16 h-16 bg-cosmic-accent text-white rounded-full shadow-[0_0_30px_rgba(56,189,248,0.5)] flex items-center justify-center hover:scale-110 transition-all z-50 border border-white/20"
            >
                <MessageSquare size={28} />
            </button>
        );
    }

    return (
        <div className={`fixed bottom-8 right-8 w-80 sm:w-96 bg-slate-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col z-50 transition-all duration-300 ${isMinimized ? 'h-20' : 'h-[500px]'}`}>
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-slate-800/20 flex justify-between items-center rounded-t-3xl">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-black text-white uppercase tracking-widest">Cosmic Chat</span>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setIsMinimized(!isMinimized)} className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
                        {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>
                    <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
                        <X size={16} />
                    </button>
                </div>
            </div>

            {!isMinimized && (
                <>
                    {/* Messages Area */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 opacity-50">
                                <MessageSquare size={40} />
                                <p className="text-xs font-bold uppercase tracking-widest">No transmissions yet.</p>
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <div key={msg.id} className={`flex flex-col ${msg.user_id === user.id ? 'items-end' : 'items-start'}`}>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                                            {msg.username}
                                        </span>
                                    </div>
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.user_id === user.id
                                        ? 'bg-cosmic-glow text-slate-950 font-medium rounded-tr-none shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                                        : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSendMessage} className="p-4 bg-slate-950/50 rounded-b-3xl border-t border-white/5">
                        <div className="relative">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Broadcast a thought..."
                                className="w-full bg-slate-900 border border-white/5 rounded-2xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-cosmic-glow/50 transition-all placeholder:text-slate-700"
                            />
                            <button
                                type="submit"
                                disabled={!newMessage.trim() || isLoading}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cosmic-glow text-slate-950 rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:scale-100"
                            >
                                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            </button>
                        </div>
                    </form>
                </>
            )}
        </div>
    );
};

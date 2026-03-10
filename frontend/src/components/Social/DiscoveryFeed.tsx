import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Newspaper, Rocket, TrendingUp, MessageSquare, Image as ImageIcon, ExternalLink, Clock, ChevronRight, Plus, Send } from 'lucide-react';
import { PostUpdateModal } from './PostUpdateModal';
import { IdeaSubmissionModal } from '../Ecosystem/IdeaSubmissionModal';

interface FeedItem {
    id: string;
    type: 'news' | 'project' | 'update' | 'recommendation' | 'activity';
    title: string;
    content: string;
    timestamp: string;
    username?: string;
    source?: string;
    link?: string;
    entity_type?: string;
    media_url?: string;
    votes?: number;
    activity_type?: string;
    metadata?: any;
}

export const DiscoveryFeed: React.FC = () => {
    const [items, setItems] = useState<FeedItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState<string>('all');
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);

    const fetchDiscovery = useCallback(async () => {
        try {
            const response = await fetch('http://localhost:3001/api/social/discovery');
            const data = await response.json();
            setItems(data);
        } catch (error) {
            console.error('Failed to fetch discovery feed:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDiscovery();
        const interval = setInterval(fetchDiscovery, 30000);
        return () => clearInterval(interval);
    }, [fetchDiscovery]);

    const filteredItems = filter === 'all'
        ? items
        : items.filter(item => item.type === filter);

    const handleSuccess = () => {
        fetchDiscovery();
    };

    if (isLoading) {
        return <div className="p-8 text-center text-slate-500 font-bold uppercase tracking-widest animate-pulse">Scanning the Multiverse...</div>;
    }

    return (
        <div className="space-y-8 relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-3">
                    <Sparkles className="text-cosmic-glow animate-pulse" size={24} />
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Discovery Feed</h2>
                </div>

                <div className="flex flex-wrap gap-4 items-center">
                    <div className="flex gap-2 p-1 bg-slate-900/50 rounded-xl border border-white/5 overflow-x-auto scrollbar-hide">
                        {['all', 'news', 'project', 'update', 'activity'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? 'bg-white text-slate-950 shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsUpdateModalOpen(true)}
                            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-all group relative"
                            title="Transmit Signal"
                        >
                            <Send size={18} />
                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">Signal</span>
                        </button>
                        <button
                            onClick={() => setIsIdeaModalOpen(true)}
                            className="p-2.5 bg-cosmic-glow text-slate-950 rounded-xl hover:scale-110 transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)] group relative"
                            title="Share Vision"
                        >
                            <Plus size={18} />
                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] font-black px-2 py-1 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">Vision</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {filteredItems.map((item) => (
                    <div key={item.id} className="group relative bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-6 hover:bg-slate-900/60 hover:border-cosmic-accent/30 transition-all duration-500 overflow-hidden">

                        {/* Type Indicator Line */}
                        <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${item.type === 'news' ? 'bg-blue-500' :
                            item.type === 'project' ? 'bg-purple-500' :
                                item.type === 'update' ? 'bg-cosmic-accent' :
                                    item.type === 'activity' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`} />

                        <div className="flex gap-6">
                            {/* Icon Column */}
                            <div className="hidden sm:flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform ${item.type === 'news' ? 'bg-blue-500/10 text-blue-400' :
                                    item.type === 'project' ? 'bg-purple-500/10 text-purple-400' :
                                        item.type === 'update' ? 'bg-cosmic-accent/10 text-cosmic-glow' :
                                            item.type === 'activity' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                                    }`}>
                                    {item.type === 'news' && <Newspaper size={20} />}
                                    {item.type === 'project' && <Rocket size={20} />}
                                    {item.type === 'update' && <MessageSquare size={20} />}
                                    {item.type === 'activity' && <Clock size={20} />}
                                    {item.type === 'recommendation' && <Sparkles size={20} />}
                                </div>
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${item.type === 'news' ? 'text-blue-400 border-blue-500/20 bg-blue-500/5' :
                                            item.type === 'project' ? 'text-purple-400 border-purple-500/20 bg-purple-500/5' :
                                                item.type === 'update' ? 'text-cosmic-glow border-cosmic-accent/20 bg-cosmic-accent/5' :
                                                    item.type === 'activity' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' : 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
                                            }`}>
                                            {item.type}
                                        </span>
                                        {item.source && <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{item.source}</span>}
                                        {item.username && <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">@{item.username}</span>}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-bold uppercase">
                                        <Clock size={10} />
                                        {new Date(item.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>

                                <h3 className="text-lg font-black text-white mb-2 leading-tight group-hover:text-cosmic-glow transition-colors">
                                    {item.title}
                                </h3>

                                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 mb-4">
                                    {item.content}
                                </p>

                                {item.media_url && (
                                    <div className="rounded-2xl overflow-hidden border border-white/5 mb-4 aspect-video bg-slate-950 flex items-center justify-center relative group/media">
                                        <ImageIcon className="text-slate-800" size={32} />
                                        <div className="absolute inset-0 bg-cosmic-glow/5 opacity-0 group-hover/media:opacity-100 transition-opacity" />
                                        <span className="absolute bottom-2 right-2 text-[8px] font-black text-slate-600 bg-slate-900/80 px-2 py-1 rounded">Media Transmission</span>
                                    </div>
                                )}

                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                    {item.type === 'project' && (
                                        <div className="flex items-center gap-1.5 text-cosmic-accent">
                                            <TrendingUp size={12} />
                                            <span className="text-[10px] font-black">{item.votes} Votes</span>
                                        </div>
                                    )}
                                    {item.type === 'news' && item.link && (
                                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-400 hover:text-white transition-colors">
                                            <span className="text-[10px] font-black uppercase tracking-widest">Read Signal</span>
                                            <ExternalLink size={12} />
                                        </a>
                                    )}
                                    {item.type === 'update' && (
                                        <button className="flex items-center gap-1.5 text-slate-500 hover:text-white transition-colors">
                                            <span className="text-[10px] font-black uppercase tracking-widest">Connect Thread</span>
                                            <ChevronRight size={12} />
                                        </button>
                                    )}
                                    {item.type === 'recommendation' && (
                                        <button className="flex items-center gap-1.5 text-emerald-400 hover:text-white transition-colors">
                                            <span className="text-[10px] font-black uppercase tracking-widest">Resonate</span>
                                            <ChevronRight size={12} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isUpdateModalOpen && (
                <PostUpdateModal
                    isOpen={isUpdateModalOpen}
                    onClose={() => setIsUpdateModalOpen(false)}
                    entityType="project"
                    entityId={0} // 0 for general community update
                    onSuccess={handleSuccess}
                />
            )}

            {isIdeaModalOpen && (
                <IdeaSubmissionModal
                    isOpen={isIdeaModalOpen}
                    onClose={() => setIsIdeaModalOpen(false)}
                    onSuccess={handleSuccess}
                />
            )}
        </div>
    );
};

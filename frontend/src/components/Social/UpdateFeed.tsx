import React, { useState, useEffect } from 'react';
import { Newspaper, MessageSquare, Image as ImageIcon, Rocket, Clock } from 'lucide-react';

interface Update {
    id: number;
    entity_type: 'project' | 'experiment';
    entity_id: number;
    user_id: number;
    username: string;
    type: 'note' | 'milestone' | 'media';
    content: string;
    media_url: string;
    created_at: string;
}

export const UpdateFeed: React.FC = () => {
    const [updates, setUpdates] = useState<Update[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchUpdates = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/social/updates');
            const data = await response.json();
            setUpdates(data);
        } catch (error) {
            console.error('Failed to fetch updates:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUpdates();
    }, []);

    if (isLoading) {
        return <div className="p-8 text-center text-slate-500 font-bold uppercase tracking-widest animate-pulse">Synchronizing Updates...</div>;
    }

    if (updates.length === 0) {
        return (
            <div className="p-12 text-center bg-slate-900/50 rounded-[3rem] border border-dashed border-slate-800">
                <Rocket className="mx-auto text-slate-700 mb-4" size={48} />
                <h3 className="text-xl font-bold text-slate-400">The feed is quiet.</h3>
                <p className="text-slate-600 max-w-xs mx-auto text-sm mt-2">Projects in the cosmic ecosystem haven't shared progress yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
                <Newspaper className="text-cosmic-glow" size={24} />
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Community Pulse</h2>
            </div>

            {updates.map((update) => (
                <div key={update.id} className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-8 hover:border-cosmic-accent/30 transition-all group overflow-hidden relative">
                    {/* Left Accent Bar */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${update.entity_type === 'project' ? 'bg-purple-500' : 'bg-cosmic-accent'
                        }`} />

                    <div className="flex gap-6">
                        <div className="hidden sm:flex flex-col items-center">
                            <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-white/5 flex items-center justify-center text-cosmic-accent font-black">
                                {update.username.substring(0, 1)}
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-sm font-black text-white">{update.username}</span>
                                        <span className="text-[10px] px-2 py-0.5 bg-white/5 rounded-full text-slate-500 font-bold border border-white/5 uppercase">
                                            {update.entity_type === 'project' ? 'Startup' : 'Idea'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                        <Clock size={10} />
                                        {new Date(update.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className={`p-2 rounded-xl border border-white/5 text-slate-400 ${update.type === 'milestone' ? 'bg-cosmic-accent/10 border-cosmic-accent/20 text-cosmic-glow' : 'bg-white/5'
                                    }`}>
                                    {update.type === 'note' && <MessageSquare size={18} />}
                                    {update.type === 'milestone' && <Rocket size={18} />}
                                    {update.type === 'media' && <ImageIcon size={18} />}
                                </div>
                            </div>

                            <p className="text-slate-300 leading-relaxed mb-6 font-medium">
                                {update.content}
                            </p>

                            {update.media_url && (
                                <div className="rounded-3xl overflow-hidden border border-white/10 mb-6 group-hover:border-cosmic-accent/30 transition-all bg-slate-950 aspect-video flex items-center justify-center">
                                    <ImageIcon className="text-slate-800" size={48} />
                                    {/* In a real app, this would be <img src={update.media_url} /> */}
                                    <span className="absolute text-[10px] font-black text-slate-700 bg-slate-900/80 px-4 py-2 rounded-full border border-white/5">
                                        [ MEDIA TRANSMISSION: {update.media_url.split('/').pop()} ]
                                    </span>
                                </div>
                            )}

                            <div className="flex gap-4 border-t border-white/5 pt-6">
                                <button className="text-xs font-bold text-slate-600 hover:text-cosmic-glow transition-colors uppercase tracking-widest">Support Idea</button>
                                <button className="text-xs font-bold text-slate-600 hover:text-white transition-colors uppercase tracking-widest ml-auto">View Thread</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

import React, { useState } from 'react';
import { X, Rocket, Send, MessageSquare, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface PostUpdateModalProps {
    isOpen: boolean;
    onClose: () => void;
    entityType: 'project' | 'experiment';
    entityId: number;
    onSuccess: () => void;
}

export const PostUpdateModal: React.FC<PostUpdateModalProps> = ({ isOpen, onClose, entityType, entityId, onSuccess }) => {
    const { token } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [type, setType] = useState<'note' | 'milestone' | 'media'>('note');
    const [content, setContent] = useState('');
    const [mediaUrl, setMediaUrl] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch('http://localhost:3001/api/social/updates', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    entity_type: entityType,
                    entity_id: entityId,
                    type,
                    content,
                    media_url: mediaUrl
                })
            });

            if (!response.ok) throw new Error('Failed to post update');

            onSuccess();
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        {entityId === 0 ? <MessageSquare className="text-cosmic-glow" /> : <Rocket className="text-cosmic-glow" />}
                        {entityId === 0 ? 'Share Thought' : 'Post Update'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <div className="flex gap-4 p-1 bg-slate-950 rounded-2xl border border-white/5">
                        {[
                            { id: 'note', icon: MessageSquare, label: 'Note' },
                            { id: 'milestone', icon: Rocket, label: 'Goal' },
                            { id: 'media', icon: ImageIcon, label: 'Media' }
                        ].map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setType(t.id as any)}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase transition-all ${type === t.id ? 'bg-slate-800 text-white border border-white/10' : 'text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                <t.icon size={16} />
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <textarea
                        required
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={entityId === 0 ? "What's on your mind?" : "What's the latest progress?"}
                        rows={4}
                        className="w-full bg-slate-950 border border-white/5 rounded-2xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all font-medium resize-none"
                    />

                    {type === 'media' && (
                        <input
                            type="text"
                            value={mediaUrl}
                            onChange={(e) => setMediaUrl(e.target.value)}
                            placeholder="Media URL (Image or Video link)"
                            className="w-full bg-slate-950 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all font-medium"
                        />
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting || !content}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-cosmic-glow text-slate-950 font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 shadow-[0_0_20px_rgba(56,189,248,0.3)] uppercase tracking-widest text-sm"
                    >
                        {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                        {entityId === 0 ? 'Broadcast Thought' : 'Transmit Progress'}
                    </button>
                </form>
            </div>
        </div>
    );
};

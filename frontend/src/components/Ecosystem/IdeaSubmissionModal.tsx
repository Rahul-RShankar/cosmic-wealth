import React, { useState } from 'react';
import { X, Lightbulb, Send, Info, Code, Paperclip, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface IdeaSubmissionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const IdeaSubmissionModal: React.FC<IdeaSubmissionModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const { token } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        implementation_details: '',
        attachments: [] as string[]
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch('http://localhost:3001/api/ecosystem/experiments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error('Failed to submit idea');

            onSuccess();
            onClose();
            setFormData({ title: '', description: '', implementation_details: '', attachments: [] });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-8 border-b border-white/5 bg-slate-800/20">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-cosmic-glow/20 rounded-lg text-cosmic-glow">
                            <Lightbulb size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-white">Share Your Idea</h2>
                            <p className="text-slate-500 text-sm">Blueprint a new dimension of innovation.</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-all"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                <Info size={14} /> Project Title
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. Geometric Liquidity Engine"
                                className="w-full bg-slate-950 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                <Info size={14} /> About the Idea
                            </label>
                            <textarea
                                required
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Briefly describe the vision and purpose..."
                                rows={3}
                                className="w-full bg-slate-950 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all font-medium resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                <Code size={14} /> How it Works / Implementation Details
                            </label>
                            <textarea
                                value={formData.implementation_details}
                                onChange={e => setFormData({ ...formData, implementation_details: e.target.value })}
                                placeholder="Technical breakdown, architectural drafts, or mathematical models..."
                                rows={4}
                                className="w-full bg-slate-950 border border-white/5 rounded-xl px-4 py-3 font-mono text-sm text-sky-300 placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow/50 transition-all resize-none"
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="button"
                                className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:border-white/20"
                            >
                                <Paperclip size={16} /> Upload Resources (Docs, Images, PDFs)
                            </button>
                            <p className="text-[10px] text-slate-600 mt-2 font-bold uppercase tracking-tighter">MAX FILE SIZE: 25MB (MOCKUP)</p>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-4 border-t border-white/5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 text-slate-400 font-bold hover:text-white transition-all uppercase tracking-widest text-xs"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-cosmic-glow text-slate-950 font-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                        >
                            {isSubmitting ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <Send size={18} />
                            )}
                            PUBLISH TO ECOSYSTEM
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

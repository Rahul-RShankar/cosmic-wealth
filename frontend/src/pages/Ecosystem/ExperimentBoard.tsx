import React, { useState, useEffect } from 'react';
import { Lightbulb, Plus, ThumbsUp, TrendingUp, MessageSquare, Code, Newspaper } from 'lucide-react';
import { IdeaSubmissionModal } from '../../components/Ecosystem/IdeaSubmissionModal';
import { PostUpdateModal } from '../../components/Social/PostUpdateModal';

interface Experiment {
    id: string;
    title: string;
    user_id: number;
    username: string;
    description: string;
    implementation_details: string;
    attachments: string | null;
    votes: number;
    created_at: string;
}

export const ExperimentBoard: React.FC = () => {
    const [experiments, setExperiments] = useState<Experiment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [updatingEntity, setUpdatingEntity] = useState<{ type: 'experiment', id: number } | null>(null);

    const fetchExperiments = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/ecosystem/experiments');
            const data = await response.json();
            setExperiments(data);
        } catch (error) {
            console.error('Failed to fetch experiments:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchExperiments();
    }, []);

    return (
        <div className="w-full max-w-6xl animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black mb-3 text-white">Experiments & Ideas</h2>
                    <p className="text-slate-500 font-medium">Crowdsourced innovation and pre-startup architectural drafts.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-2.5 bg-slate-800 text-slate-300 font-bold rounded-xl flex items-center gap-2 hover:bg-slate-700 transition-all border border-slate-700">
                        <TrendingUp size={18} /> TOP VOTED
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-cosmic-glow text-slate-950 font-black rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                    >
                        <Plus size={20} /> New Idea
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    <div className="col-span-full h-64 flex items-center justify-center text-slate-500 font-bold uppercase tracking-widest animate-pulse">
                        Synchronizing Ideas...
                    </div>
                ) : experiments.map((exp) => (
                    <div key={exp.id} className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2rem] hover:border-purple-500/50 transition-all group relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all" />

                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-purple-500/30 transition-all">
                                <Lightbulb className="text-cosmic-glow" size={24} />
                            </div>
                            <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-950 rounded-full border border-white/5">
                                <span className="text-cosmic-accent font-black text-sm">{exp.votes}</span>
                                <ThumbsUp size={14} className="text-slate-500" />
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cosmic-accent transition-colors line-clamp-1">
                            {exp.title}
                        </h3>
                        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                            {exp.description}
                        </p>

                        <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-600">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-cosmic-accent">
                                    {exp.username?.substring(0, 1) || 'U'}
                                </div>
                                {exp.username || 'Anonymous'}
                            </div>
                            <div className="flex gap-4">
                                <button className="hover:text-white transition-colors flex items-center gap-1 group/link">
                                    <MessageSquare size={12} /> Feedback
                                </button>
                                <button
                                    onClick={() => setUpdatingEntity({ type: 'experiment', id: Number(exp.id) })}
                                    className="text-cosmic-glow hover:text-white transition-colors flex items-center gap-1 font-bold"
                                >
                                    <Newspaper size={12} /> Progress
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                <div
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gradient-to-br from-slate-900 to-slate-950 border border-dashed border-slate-700/50 p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group cursor-pointer hover:border-cosmic-accent/50 transition-all"
                >
                    <div className="w-16 h-16 bg-cosmic-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-cosmic-accent/20 transition-all">
                        <Code className="text-cosmic-accent" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Have a vision?</h3>
                    <p className="text-slate-500 text-sm mb-6">Contribute to the cosmic knowledge board and get community funding.</p>
                </div>
            </div>

            <IdeaSubmissionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchExperiments}
            />

            {updatingEntity && (
                <PostUpdateModal
                    isOpen={!!updatingEntity}
                    onClose={() => setUpdatingEntity(null)}
                    entityType={updatingEntity.type}
                    entityId={updatingEntity.id}
                    onSuccess={() => setUpdatingEntity(null)}
                />
            )}
        </div>
    );
};

import React, { useState } from 'react';
import { Trophy, Send, Sparkles, User, Info, Lock } from 'lucide-react';
import { submitPrediction } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const PredictionForm: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [userName] = useState(user?.username || '');
    const [predictions, setPredictions] = useState(['', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userName.trim() || predictions.some(p => !p.trim())) {
            setError("Please fill out your name and all 5 predictions.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await submitPrediction(userName, predictions);
            setSuccess(true);
            setPredictions(['', '', '', '', '']);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err: any) {
            setError(err.message || 'Failed to submit prediction');
        } finally {
            setLoading(false);
        }
    };

    const handlePredictionChange = (index: number, value: string) => {
        const newPreds = [...predictions];
        newPreds[index] = value;
        setPredictions(newPreds);
    };

    return (
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl w-full shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles size={120} className="text-cosmic-accent" />
            </div>

            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20">
                    <Trophy className="text-yellow-400" size={28} />
                </div>
                <div>
                    <h3 className="text-2xl font-black text-white">The Elite Prediction</h3>
                    <p className="text-slate-500 text-sm">Submit your vision for the Top 5</p>
                </div>
            </div>

            <div className="bg-sky-400/5 border border-sky-400/10 p-4 rounded-xl mb-8 flex gap-3 items-start">
                <Info className="text-sky-400 shrink-0 mt-0.5" size={16} />
                <p className="text-sky-300/80 text-xs leading-relaxed">
                    Predictions are public but anonymized. Match the AI-verified leaderboard at the end of the week to climb the community rank!
                </p>
            </div>

            {success && (
                <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-2xl mb-8 text-sm border border-emerald-500/20 text-center font-bold animate-bounce">
                    ✨ Your vision has been recorded!
                </div>
            )}

            {error && (
                <div className="bg-rose-500/10 text-rose-400 p-4 rounded-2xl mb-8 text-sm border border-rose-500/20 text-center">
                    {error}
                </div>
            )}

            {!user ? (
                <div className="text-center py-12 px-6 bg-slate-950/30 rounded-3xl border border-slate-800 border-dashed relative z-10">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <Lock className="text-slate-600" size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Locked Dimension</h4>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                        You must be authenticated to submit predictions and join the global leaderboard.
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="px-8 py-3 bg-cosmic-accent text-white font-black rounded-xl hover:bg-sky-400 transition-all shadow-[0_0_20px_rgba(56,189,248,0.2)] active:scale-95"
                    >
                        LOGIN TO UNLOCK
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                            <User size={12} /> Logged in as
                        </label>
                        <div className="w-full bg-slate-950/20 border border-slate-800/50 rounded-2xl p-4 text-slate-300 font-bold">
                            {user.username}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">The Predictions</label>
                        <div className="grid grid-cols-1 gap-3">
                            {predictions.map((p, i) => (
                                <div key={i} className="group/input relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-700 group-focus-within/input:text-cosmic-accent transition-colors">
                                        #{i + 1}
                                    </span>
                                    <input
                                        type="text"
                                        value={p}
                                        onChange={e => handlePredictionChange(i, e.target.value)}
                                        className="w-full bg-slate-950/30 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-1 focus:ring-slate-600 focus:border-transparent outline-none transition-all"
                                        placeholder="Enter Name..."
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 bg-gradient-to-r from-cosmic-accent to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-sky-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50 transform active:scale-[0.98]"
                    >
                        {loading ? 'TRANSMITTING...' : (
                            <>
                                LOCK PREDICTIONS <Send size={20} className="text-white/80" />
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
    );
};

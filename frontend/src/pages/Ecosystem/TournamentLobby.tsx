import React, { useState } from 'react';
import { Trophy, Users, Timer, Star, Play, Award, Zap, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TOURNAMENTS = [
    { id: 1, title: 'The Centibillionaire Rush', type: 'Wealth Rank', players: 124, prize: '$500 CR', status: 'LIVE', color: 'text-yellow-400' },
    { id: 2, title: 'Startup Pitch Arena', type: 'Venture Quiz', players: 42, prize: '$1.2K CR', status: 'Starts in 12m', color: 'text-purple-400' },
    { id: 3, title: 'Founder\'s Instinct', type: 'Strategy', players: 15, prize: '$200 CR', status: 'Waiting...', color: 'text-sky-400' },
];

export const TournamentLobby: React.FC = () => {
    const { token } = useAuth();
    const [joiningId, setJoiningId] = useState<number | null>(null);
    const [joinedIds, setJoinedIds] = useState<number[]>([]);

    const handleJoin = async (tournamentId: number) => {
        setJoiningId(tournamentId);
        try {
            const response = await fetch(`http://localhost:3001/api/ecosystem/tournaments/${tournamentId}/join`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok || response.status === 400) {
                setJoinedIds(prev => [...prev, tournamentId]);
            }
        } catch (error) {
            console.error('Failed to join tournament:', error);
        } finally {
            setJoiningId(null);
        }
    };

    return (
        <div className="w-full max-w-6xl animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black mb-3 text-white">Quiz Tournaments</h2>
                    <p className="text-slate-500 font-medium">Test your cosmic knowledge and rank among the elite founders.</p>
                </div>
                <div className="flex items-center gap-4 bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2 px-3 border-r border-white/10">
                        <Award className="text-yellow-500" size={20} />
                        <span className="font-black text-white">2,450 <span className="text-[10px] text-slate-500 tracking-tighter ml-1">POINTS</span></span>
                    </div>
                    <div className="flex items-center gap-2 px-3">
                        <Zap className="text-purple-500" size={20} />
                        <span className="font-black text-white">#12 <span className="text-[10px] text-slate-500 tracking-tighter ml-1">RANK</span></span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-4 pl-1">Active Arenas</h3>
                    {TOURNAMENTS.map((t) => (
                        <div key={t.id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-[2rem] hover:bg-slate-900 transition-all group flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                            <div className={`absolute top-0 left-0 w-1 h-full bg-current ${t.color}`} />

                            <div className="w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Trophy className={t.color} size={32} />
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <h4 className="text-xl font-black text-white mb-1">{t.title}</h4>
                                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                                        <Star size={12} className="text-slate-600" /> {t.type}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                                        <Users size={12} className="text-slate-600" /> {t.players} Players
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col items-center md:items-end gap-2 text-white">
                                <div className="flex items-center gap-2">
                                    <Timer size={14} className="text-slate-500" />
                                    <span className="text-xs font-bold text-slate-300">{t.status}</span>
                                </div>
                                <div className="text-lg font-black tracking-widest">{t.prize}</div>
                            </div>

                            <button
                                onClick={() => handleJoin(t.id)}
                                disabled={joiningId === t.id || joinedIds.includes(t.id)}
                                className={`px-8 py-3 font-black rounded-xl transition-all active:scale-95 flex items-center gap-2 ${joinedIds.includes(t.id)
                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 cursor-default'
                                        : 'bg-white text-slate-950 hover:bg-cosmic-glow'
                                    }`}
                            >
                                {joiningId === t.id ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : joinedIds.includes(t.id) ? (
                                    <>REGISTERED <CheckCircle2 size={16} /></>
                                ) : (
                                    <>JOIN <Play size={16} fill="currentColor" /></>
                                )}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="space-y-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-4 pl-1">Global Top 5</h3>
                    <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-6 space-y-6">
                        {[1, 2, 3, 4, 5].map((r) => (
                            <div key={r} className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm ${r === 1 ? 'bg-yellow-500 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
                                    {r}
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-bold text-white">Quantum_Dev</div>
                                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">15,420 CR</div>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

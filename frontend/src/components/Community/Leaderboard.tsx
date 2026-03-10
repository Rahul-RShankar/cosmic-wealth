import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { fetchPredictions, fetchTopFive } from '../../lib/api';
import type { PredictionEntry, TopFiveEntry } from '../../lib/api';
import { TrendingUp, Award, ShieldCheck } from 'lucide-react';

export const Leaderboard: React.FC = () => {
    const [entries, setEntries] = useState<PredictionEntry[]>([]);
    const [topFive, setTopFive] = useState<TopFiveEntry[]>([]);
    const [loading, setLoading] = useState(true);

    const anonymizeName = (name: string) => {
        if (name.length <= 3) return "***";
        return name.substring(0, 1) + "***" + name.substring(name.length - 2);
    };

    const loadData = async () => {
        setLoading(true);
        try {
            const [preds, top5] = await Promise.all([
                fetchPredictions(),
                fetchTopFive()
            ]);
            setEntries(preds);
            setTopFive(top5);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        // Auto-refresh every 30 seconds
        const interval = setInterval(loadData, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            {/* AI Verified Leaderboard */}
            <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-700/50 pb-4">
                    <Award className="text-yellow-400" size={24} />
                    <h3 className="text-xl font-medium">Real-time AI Top 5</h3>
                    <div className="ml-auto flex items-center gap-1 text-[10px] text-sky-400 bg-sky-400/10 px-2 py-0.5 rounded border border-sky-400/20">
                        <ShieldCheck size={10} /> VERIFIED
                    </div>
                </div>

                <div className="space-y-3 flex-1">
                    {topFive.map((person, i) => (
                        <div key={i} className="flex items-center gap-4 bg-slate-900/40 p-3 rounded-xl border border-slate-800 hover:border-slate-700 transition-all group">
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${i === 0 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30" :
                                i === 1 ? "bg-slate-300/20 text-slate-300 border border-slate-300/30" :
                                    i === 2 ? "bg-orange-500/20 text-orange-500 border border-orange-500/30" :
                                        "bg-slate-800 text-slate-500"
                                }`}>
                                {i + 1}
                            </span>
                            <div className="flex-1">
                                <p className="font-bold text-white group-hover:text-cosmic-accent transition-colors">{person.name}</p>
                                <p className="text-xs text-slate-500">
                                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(person.netWorthUsd)}
                                </p>
                            </div>
                            <div className={`text-xs font-mono font-bold ${person.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                                {person.change}
                            </div>
                        </div>
                    ))}
                    {loading && topFive.length === 0 && (
                        <div className="space-y-3">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="h-14 bg-slate-900/20 animate-pulse rounded-xl" />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Community Feed */}
            <div className="flex flex-col h-full border-l border-slate-700/30 pl-0 md:pl-8">
                <div className="flex items-center justify-between mb-6 border-b border-slate-700/50 pb-4">
                    <div className="flex items-center gap-3">
                        <TrendingUp className="text-purple-400" size={24} />
                        <h3 className="text-xl font-medium">Community Feed</h3>
                    </div>
                    <button
                        onClick={loadData}
                        disabled={loading}
                        className="p-2 hover:bg-slate-700 rounded-full transition-colors text-slate-400"
                    >
                        <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                    </button>
                </div>

                {entries.length === 0 && !loading ? (
                    <div className="text-center py-12 text-slate-500 italic">
                        No predictions yet...
                    </div>
                ) : (
                    <div className="space-y-4 custom-scrollbar overflow-y-auto max-h-[500px] pr-2">
                        {entries.map(entry => (
                            <div key={entry.id} className="bg-slate-900/30 border border-slate-800 p-4 rounded-xl border-l-2 border-l-purple-500/50">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="font-bold text-slate-300 text-sm">{anonymizeName(entry.userName)}</span>
                                    <span className="text-[10px] text-slate-500 font-mono">
                                        {new Date(entry.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {entry.predictions.map((p, i) => (
                                        <span key={i} className="text-[10px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded border border-slate-700/50">
                                            {p}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

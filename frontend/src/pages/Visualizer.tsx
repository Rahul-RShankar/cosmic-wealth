import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { WealthSearch } from '../components/WealthSearch';
import type { WealthData } from '../lib/api';
import { WealthVisualizer3D } from '../components/Visualizations/WealthVisualizer3D';
import { CosmicComparison } from '../components/Visualizations/CosmicComparison';
import { WealthVelocity } from '../components/Visualizations/WealthVelocity';
import { HistoricalChart } from '../components/Visualizations/HistoricalChart';
import { HoldingsVisualizer } from '../components/Visualizations/HoldingsVisualizer';

export const Visualizer: React.FC = () => {
    const [activeData, setActiveData] = useState<WealthData | null>(null);
    const [activeTab, setActiveTab] = useState<'mass' | 'holdings'>('mass');

    const handleDataFetched = (data: WealthData) => {
        setActiveData(data);
    };

    return (
        <div className="w-full flex justify-center items-center flex-col animate-in fade-in duration-700">
            {!activeData ? (
                <div className="max-w-3xl text-center pt-20">
                    <h2 className="text-5xl md:text-7xl font-black text-center mb-6 leading-tight text-white">
                        Visualize the <span className="bg-clip-text text-transparent bg-gradient-to-r from-cosmic-accent to-purple-400 italic">Infinite.</span>
                    </h2>
                    <p className="text-slate-400 text-center text-xl mb-12 leading-relaxed">
                        Understand the sheer scale of the world's most extreme wealth through geometric grids, planetary mass comparisons, and real-time velocity tracking.
                    </p>
                    <WealthSearch onDataFetched={handleDataFetched} />
                </div>
            ) : (
                <div className="w-full space-y-8 animate-in slide-in-from-bottom-8 duration-500">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-800/30 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-md">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-2">{activeData.name}</h2>
                            <div className="text-2xl text-cosmic-accent font-mono font-bold">
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(activeData.netWorthUsd)}
                            </div>
                        </div>
                        <div className="flex-1 max-w-md bg-slate-900/50 p-4 rounded-xl border border-purple-500/30">
                            <p className="text-purple-300 italic">"{activeData.verdict}"</p>
                            <p className="text-xs text-slate-500 mt-2 text-right">— AI Analysis</p>
                        </div>
                    </div>
                    <div className="flex gap-2 p-1.5 bg-slate-900/50 border border-slate-700/50 rounded-2xl w-fit">
                        <button
                            onClick={() => setActiveTab('mass')}
                            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'mass' ? 'bg-cosmic-accent text-white shadow-[0_0_20px_rgba(56,189,248,0.3)]' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
                        >
                            Wealth Mass (3D)
                        </button>
                        <button
                            onClick={() => setActiveTab('holdings')}
                            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'holdings' ? 'bg-cosmic-accent text-white shadow-[0_0_20px_rgba(56,189,248,0.3)]' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
                        >
                            Empire & Holdings
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="lg:col-span-2">
                            {activeTab === 'mass' ? (
                                <WealthVisualizer3D netWorthUsd={activeData.netWorthUsd} />
                            ) : (
                                <HoldingsVisualizer holdings={activeData.holdings} totalNetWorth={activeData.netWorthUsd} />
                            )}
                        </div>
                        <div className="space-y-8">
                            <WealthVelocity earningsPerSecondUsd={activeData.earningsPerSecondUsd} />
                            <CosmicComparison netWorthUsd={activeData.netWorthUsd} />
                        </div>
                        <div className="lg:col-span-2">
                            <HistoricalChart netWorthUsd={activeData.netWorthUsd} growthRate={activeData.growthRate} />
                        </div>
                    </div>

                    <div className="flex justify-center mt-12">
                        <button
                            onClick={() => setActiveData(null)}
                            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-full font-medium transition-colors border border-slate-600 text-slate-300 flex items-center gap-2"
                        >
                            <Search size={18} /> Search Another
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

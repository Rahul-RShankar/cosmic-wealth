import React, { useMemo } from 'react';
import { Building2, Briefcase, Home, PlusCircle, PieChart } from 'lucide-react';

interface Holding {
    name: string;
    valueUsd: number;
    type: 'Company' | 'Asset' | 'Real Estate' | 'Other';
}

interface Props {
    holdings: Holding[];
    totalNetWorth: number;
}

const getIcon = (type: string) => {
    switch (type) {
        case 'Company': return <Building2 size={20} className="text-sky-400" />;
        case 'Asset': return <Briefcase size={20} className="text-purple-400" />;
        case 'Real Estate': return <Home size={20} className="text-emerald-400" />;
        default: return <PlusCircle size={20} className="text-slate-400" />;
    }
};

const getTypeColor = (type: string) => {
    switch (type) {
        case 'Company': return 'border-sky-500/30 bg-sky-500/5';
        case 'Asset': return 'border-purple-500/30 bg-purple-500/5';
        case 'Real Estate': return 'border-emerald-500/30 bg-emerald-500/5';
        default: return 'border-slate-500/30 bg-slate-500/5';
    }
};

export const HoldingsVisualizer: React.FC<Props> = ({ holdings, totalNetWorth }) => {
    const sortedHoldings = useMemo(() => {
        return [...holdings].sort((a, b) => b.valueUsd - a.valueUsd);
    }, [holdings]);

    if (!holdings || holdings.length === 0) {
        return (
            <div className="w-full py-20 text-center bg-slate-900/40 rounded-3xl border border-slate-800 border-dashed">
                <p className="text-slate-500">No specific holdings data extracted for this entity.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedHoldings.map((holding, idx) => {
                    const percentage = (holding.valueUsd / totalNetWorth) * 100;
                    return (
                        <div
                            key={idx}
                            className={`p-6 rounded-2xl border backdrop-blur-md transition-all hover:scale-[1.02] ${getTypeColor(holding.type)}`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-slate-950/50 rounded-xl border border-white/5 shadow-inner">
                                    {getIcon(holding.type)}
                                </div>
                                <span className="text-[10px] font-black font-mono px-2 py-1 bg-white/5 rounded-md text-slate-400 tracking-widest border border-white/5">
                                    {holding.type.toUpperCase()}
                                </span>
                            </div>

                            <h4 className="text-xl font-black text-white mb-1 line-clamp-1">{holding.name}</h4>
                            <p className="text-2xl font-mono font-bold text-cosmic-accent leading-none">
                                {new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD',
                                    maximumFractionDigits: 0,
                                    notation: 'compact'
                                }).format(holding.valueUsd)}
                            </p>

                            <div className="mt-6 space-y-2">
                                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                                    <span>Empire Share</span>
                                    <span>{percentage < 0.1 ? '< 0.1%' : `${percentage.toFixed(1)}%`}</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-950/50 rounded-full overflow-hidden border border-white/5">
                                    <div
                                        className="h-full bg-gradient-to-r from-cosmic-accent to-purple-500 rounded-full"
                                        style={{ width: `${Math.min(100, percentage)}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Empire Summary Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-purple-900/20 p-8 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 bg-cosmic-accent/10 rounded-full flex items-center justify-center border border-cosmic-accent/20 shrink-0">
                    <PieChart className="text-cosmic-accent" size={40} />
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-black text-white mb-2">Empire Composition</h3>
                    <p className="text-slate-400 leading-relaxed">
                        This visualization breaks down the primary holdings of the searched entity. Values are estimated based on latest market valuations and search-grounded AI data.
                    </p>
                </div>
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-white/5 min-w-[200px]">
                    <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Major Holdings</p>
                    <p className="text-3xl font-mono font-bold text-white">{sortedHoldings.length}</p>
                </div>
            </div>
        </div>
    );
};

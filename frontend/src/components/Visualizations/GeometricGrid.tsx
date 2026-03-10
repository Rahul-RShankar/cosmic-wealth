import React, { useMemo } from 'react';

interface GeometricGridProps {
    netWorthUsd: number;
}

export const GeometricGrid: React.FC<GeometricGridProps> = ({ netWorthUsd }) => {
    // Representing wealth as a grid. Let each block = $1 Billion.
    const BILLION = 1000000000;
    const numBlocks = Math.floor(netWorthUsd / BILLION);
    const remainder = netWorthUsd % BILLION;

    const blocks = useMemo(() => {
        const list = Array.from({ length: numBlocks }).map((_, i) => ({
            id: i,
            value: BILLION,
            isFull: true
        }));

        if (remainder > 0) {
            list.push({
                id: numBlocks,
                value: remainder,
                isFull: false
            });
        }

        return list;
    }, [numBlocks, remainder, BILLION]);

    if (numBlocks === 0 && remainder === 0) {
        return (
            <div className="w-full h-64 flex items-center justify-center bg-slate-800/20 rounded-2xl border border-slate-700/50">
                <p className="text-slate-500">No wealth to visualize</p>
            </div>
        );
    }

    return (
        <div className="w-full bg-slate-800/40 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-xl font-medium mb-6 border-b border-slate-700/50 pb-4">Geometric Wealth Breakdown</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-10 gap-3">
                {blocks.map((block) => (
                    <div
                        key={block.id}
                        className={`aspect-square rounded-lg flex flex-col items-center justify-center p-2 border transition-all duration-500 ${block.isFull
                            ? "bg-cosmic-accent/20 border-cosmic-accent shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                            : "bg-purple-500/10 border-purple-500/40"
                            }`}
                    >
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                            {block.isFull ? "$1B" : `<$1B`}
                        </span>
                        <div className={`w-full h-1 mt-1 rounded-full ${block.isFull ? "bg-cosmic-accent" : "bg-purple-500/40"}`}
                            style={{ width: block.isFull ? '100%' : `${(block.value / BILLION) * 100}%` }}
                        />
                    </div>
                ))}
            </div>
            <div className="mt-6 flex gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-cosmic-accent/20 border border-cosmic-accent" />
                    <span>$1 Billion Block</span>
                </div>
                {remainder > 0 && (
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-purple-500/10 border border-purple-500/40" />
                        <span>Partial Billion</span>
                    </div>
                )}
            </div>
        </div>
    );
};

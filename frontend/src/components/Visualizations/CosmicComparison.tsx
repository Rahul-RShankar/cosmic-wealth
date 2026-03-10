import React from 'react';
import { motion } from 'motion/react';

interface CosmicComparisonProps {
    netWorthUsd: number;
}

export const CosmicComparison: React.FC<CosmicComparisonProps> = ({ netWorthUsd }) => {
    // Constants
    const DOLLARS_PER_GRAM = 0.10;
    const MOON_MASS_KG = 7.342e22;

    // Calculations
    const massGrams = netWorthUsd / DOLLARS_PER_GRAM;
    const massKg = massGrams / 1000;

    // Realistically, net worth won't reach Earth mass, but we scale it down relative to everyday enormous objects.
    // E.g., Great Pyramid of Giza = 6 billion kg
    const PYRAMID_MASS_KG = 6e9;

    const pyramids = (massKg / PYRAMID_MASS_KG).toFixed(2);
    const moons = (massKg / MOON_MASS_KG).toExponential(2);

    return (
        <div className="w-full bg-slate-800/40 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cosmic-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

            <h3 className="text-xl font-medium mb-6 relative z-10 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                Cosmic Mass Equivalent
            </h3>

            <div className="relative z-10">
                <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                    If every $0.10 was converted to 1 gram of matter, this wealth would equal:
                </p>

                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-slate-400">Total Mass</span>
                            <span className="text-2xl font-bold font-mono">
                                {new Intl.NumberFormat('en-US').format(massKg)} <span className="text-sm text-slate-500">kg</span>
                            </span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-cosmic-accent to-purple-500"
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                            <div className="text-4xl mb-2">🐫</div>
                            <div className="text-sm text-slate-400 mb-1">Great Pyramids</div>
                            <div className="text-2xl font-bold">{pyramids}x</div>
                        </div>
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                            <div className="text-4xl mb-2">🌕</div>
                            <div className="text-sm text-slate-400 mb-1">Moons</div>
                            <div className="text-2xl font-bold">{moons}x</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

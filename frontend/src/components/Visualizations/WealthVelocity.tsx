import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

interface WealthVelocityProps {
    earningsPerSecondUsd: number;
}

export const WealthVelocity: React.FC<WealthVelocityProps> = ({ earningsPerSecondUsd }) => {
    const [earnedSinceOpen, setEarnedSinceOpen] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setEarnedSinceOpen(prev => prev + (earningsPerSecondUsd / 10));
        }, 100);

        return () => clearInterval(interval);
    }, [earningsPerSecondUsd]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="w-full bg-slate-800/40 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700/50 pb-4">
                <Clock className="text-cosmic-accent" size={24} />
                <h3 className="text-xl font-medium">Wealth Velocity</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col">
                    <span className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Per Second</span>
                    <span className="text-3xl font-bold text-white">
                        {formatCurrency(earningsPerSecondUsd)}
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Per Minute</span>
                    <span className="text-3xl font-bold text-slate-200">
                        {formatCurrency(earningsPerSecondUsd * 60)}
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Earned Since Viewing</span>
                    <motion.span
                        className="text-3xl font-bold text-cosmic-accent"
                        key={earnedSinceOpen}
                        initial={{ opacity: 0.8, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.1 }}
                    >
                        {formatCurrency(earnedSinceOpen)}
                    </motion.span>
                </div>
            </div>
        </div>
    );
};

import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceDot } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface HistoricalChartProps {
    netWorthUsd: number;
    growthRate: number;
}

export const HistoricalChart: React.FC<HistoricalChartProps> = ({ netWorthUsd, growthRate }) => {
    // Generate mock historical data based on current net worth and growth rate
    // Projecting backwards 10 years
    const { historyData, milestones } = useMemo(() => {
        const years = 10;
        const history = [];
        const milestoneMarkers = [];
        let current = netWorthUsd;

        for (let i = years; i >= 0; i--) {
            const year = new Date().getFullYear() - i;
            const value = current / Math.pow(1 + growthRate, i);
            history.push({
                year: year.toString(),
                value: value,
            });

            // Add milestones
            if (i === years) milestoneMarkers.push({ year: year.toString(), value, label: "Current" });
            if (value > 100e9 && current / Math.pow(1 + growthRate, i + 1) <= 100e9) {
                milestoneMarkers.push({ year: year.toString(), value, label: "$100B Club" });
            }
            if (value > 1e9 && current / Math.pow(1 + growthRate, i + 1) <= 1e9) {
                milestoneMarkers.push({ year: year.toString(), value, label: "Billionaire" });
            }
        }
        return { historyData: history, milestones: milestoneMarkers };
    }, [netWorthUsd, growthRate]);

    const formatYAxis = (value: number) => {
        if (value >= 1e9) return `$${(value / 1e9).toFixed(0)}B`;
        if (value >= 1e6) return `$${(value / 1e6).toFixed(0)}M`;
        return `$${value}`;
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
                    <p className="text-slate-300 text-sm mb-1">{label}</p>
                    <p className="text-cosmic-accent font-bold text-lg">
                        {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            maximumFractionDigits: 0
                        }).format(payload[0].value)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="w-full bg-slate-800/40 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700/50 pb-4">
                <TrendingUp className="text-green-400" size={24} />
                <h3 className="text-xl font-medium">10-Year Trajectory</h3>
            </div>

            <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={historyData} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#c084fc" stopOpacity={0.6} />
                                <stop offset="50%" stopColor="#38bdf8" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                        <XAxis
                            dataKey="year"
                            stroke="#64748b"
                            tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }}
                            tickMargin={15}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            tickFormatter={formatYAxis}
                            stroke="#64748b"
                            tick={{ fill: '#64748b', fontSize: 10 }}
                            tickMargin={10}
                            tickLine={false}
                            axisLine={false}
                            width={50}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#c084fc', strokeWidth: 1 }} />

                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#c084fc"
                            strokeWidth={4}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                            animationDuration={2500}
                        />

                        {milestones.map((ms, idx) => (
                            <ReferenceDot
                                key={idx}
                                x={ms.year}
                                y={ms.value}
                                r={6}
                                fill="#fff"
                                stroke="#c084fc"
                                strokeWidth={2}
                            />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

import React from 'react';
import { Bitcoin, Shield, Globe, TrendingUp, Search, Plus, ExternalLink } from 'lucide-react';

const CRYPTO_PROJECTS = [
    { name: 'Cosmic Ledger', type: 'Layer 1', cap: '$1.2B', growth: '+24%', status: 'Mainnet' },
    { name: 'Star-Dex', type: 'DeFi', cap: '$450M', growth: '+12%', status: 'Beta' },
    { name: 'Nebula Protocol', type: 'Infrastructure', cap: '$890M', growth: '-5%', status: 'Live' },
];

export const CryptoHub: React.FC = () => {
    return (
        <div className="w-full max-w-6xl animate-in fade-in zoom-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black mb-3">Cryptography Hub</h2>
                    <p className="text-slate-500 font-medium">Tracking the next generation of decentralized wealth.</p>
                </div>
                <button className="px-6 py-3 bg-cosmic-accent text-white font-black rounded-2xl flex items-center gap-2 hover:bg-sky-400 transition-all shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                    <Plus size={20} /> SUBMIT PROJECT
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl backdrop-blur-xl">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-4">
                        <Bitcoin className="text-orange-500" size={24} />
                    </div>
                    <div className="text-3xl font-black text-white">$2.4T</div>
                    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Total Market Cap</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl backdrop-blur-xl">
                    <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center mb-4">
                        <TrendingUp className="text-green-500" size={24} />
                    </div>
                    <div className="text-3xl font-black text-white">+8.4%</div>
                    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Ecosystem Velocity</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl backdrop-blur-xl">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4">
                        <Shield className="text-blue-500" size={24} />
                    </div>
                    <div className="text-3xl font-black text-white">42</div>
                    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Verified Clusters</div>
                </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold flex items-center gap-3">
                        <Globe size={20} className="text-cosmic-accent" /> Active Projects
                    </h3>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            className="bg-slate-950/50 border border-slate-700/50 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:border-cosmic-accent transition-all w-64"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5">
                            <tr>
                                <th className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Project Name</th>
                                <th className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Type</th>
                                <th className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Market Cap</th>
                                <th className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Status</th>
                                <th className="text-right px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {CRYPTO_PROJECTS.map((p, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="font-bold text-white group-hover:text-cosmic-accent transition-colors">{p.name}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase">{p.type}</span>
                                    </td>
                                    <td className="px-8 py-6 text-slate-300 font-mono">{p.cap}</td>
                                    <td className="px-8 py-6 text-slate-300">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                            {p.status}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-slate-500 hover:text-white transition-all">
                                            <ExternalLink size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

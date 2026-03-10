import React from 'react';
import { Rocket, Users, Zap, DollarSign, ArrowUpRight } from 'lucide-react';

const STARTUPS = [
    { name: 'Aether Dynamic', valuation: '$45M', users: '12k+', desc: 'Hyper-efficient orbital compute for decentralized AI models.', tag: 'Infrastructure', color: 'from-blue-600 to-cyan-400' },
    { name: 'CosmoPayments', valuation: '$120M', users: '250k+', desc: 'Near-instant cross-border settlement using cosmic relay networks.', tag: 'Fintech', color: 'from-purple-600 to-pink-500' },
    { name: 'Terraform Labs', valuation: '$12M', users: '1.2k', desc: 'Modular soil restoration kits for hyper-local urban farming.', tag: 'Environtech', color: 'from-green-600 to-emerald-400' },
];

export const StartupShowcase: React.FC = () => {
    return (
        <div className="w-full max-w-6xl animate-in fade-in duration-1000">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
                <div className="max-w-xl">
                    <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">Startup Space</h2>
                    <p className="text-slate-500 text-lg">Curated dimension of approved projects receiving ecosystem funding and mentorship.</p>
                </div>
                <div className="flex-shrink-0 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] text-center px-12 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cosmic-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="text-4xl font-black text-white mb-1">$1.5B</div>
                    <div className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">Total Capital Pool</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {STARTUPS.map((s, i) => (
                    <div key={i} className="group flex flex-col h-full bg-slate-900/40 border border-slate-800/50 rounded-[3rem] p-10 hover:bg-slate-900/60 transition-all duration-500 relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${s.color} opacity-[0.03] blur-3xl group-hover:opacity-[0.08] transition-all`} />

                        <div className="flex justify-between items-start mb-10">
                            <div className="w-14 h-14 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <Rocket size={24} />
                            </div>
                            <span className="text-[10px] font-black bg-white/5 px-4 py-1.5 rounded-full text-slate-400 uppercase tracking-widest border border-white/5 group-hover:border-white/10">{s.tag}</span>
                        </div>

                        <h3 className="text-3xl font-black text-white mb-4 group-hover:text-cosmic-glow transition-colors">{s.name}</h3>
                        <p className="text-slate-500 leading-relaxed mb-8 flex-1">
                            {s.desc}
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-10">
                            <div className="bg-slate-950/50 p-4 rounded-2xl border border-white/5">
                                <div className="text-xs text-slate-600 font-bold uppercase tracking-tight mb-1 flex items-center gap-1.5">
                                    <DollarSign size={10} /> Valuation
                                </div>
                                <div className="text-lg font-black text-white tracking-tight">{s.valuation}</div>
                            </div>
                            <div className="bg-slate-950/50 p-4 rounded-2xl border border-white/5">
                                <div className="text-xs text-slate-600 font-bold uppercase tracking-tight mb-1 flex items-center gap-1.5">
                                    <Users size={10} /> Community
                                </div>
                                <div className="text-lg font-black text-white tracking-tight">{s.users}</div>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-slate-950 border border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-white hover:border-slate-600 transition-all flex items-center justify-center gap-2 group/btn">
                            VIEW PITCH <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                ))}

                {/* Apply Card */}
                <div className="lg:col-span-1 bg-gradient-to-tr from-slate-900 to-slate-800 border-2 border-dashed border-slate-700 p-10 rounded-[3rem] flex flex-col items-center justify-center text-center group hover:border-cosmic-glow transition-all">
                    <div className="w-20 h-20 bg-slate-950 rounded-full flex items-center justify-center mb-8 relative">
                        <div className="absolute inset-0 bg-cosmic-glow/20 rounded-full blur-xl group-hover:animate-pulse" />
                        <Zap className="text-cosmic-accent relative z-10" size={32} />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4">Launch Your Vision</h3>
                    <p className="text-slate-500 mb-10 px-6">Submit your project from the tech experiments board to be reviewed for funding.</p>
                    <button className="px-10 py-5 bg-white text-slate-950 font-black rounded-2xl shadow-2xl hover:bg-cosmic-glow transition-all active:scale-95 uppercase text-xs tracking-widest">
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

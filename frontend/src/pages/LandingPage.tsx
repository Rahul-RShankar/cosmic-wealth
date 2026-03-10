import React from 'react';
import { Link } from 'react-router-dom';
import {
    Sparkles,
    ChevronRight,
    Box,
    Globe,
    Zap,
    BarChart3,
    ShieldCheck,
    Rocket,
    ArrowUpRight
} from 'lucide-react';

export const LandingPage: React.FC = () => {
    return (
        <div className="w-full min-h-screen bg-slate-950 text-slate-200 overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-40 px-6 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-cosmic-glow/20 to-transparent blur-[120px] pointer-events-none" />

                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cosmic-accent text-xs font-black tracking-widest uppercase mb-10 animate-fade-in">
                        <Sparkles size={14} /> The World's Most Powerful Wealth Visualizer
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] text-white mb-8">
                        Understand the <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cosmic-glow via-sky-400 to-purple-500 italic pb-4">
                            Infinite Scale.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-slate-400 leading-relaxed mb-12">
                        Cosmic Wealth combines real-time data ingestion with high-fidelity 3D visualization to reveal the sheer magnitude of world-class empires. From planetary mass comparisons to real-time earnings velocity.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            to="/signup"
                            className="w-full sm:w-auto px-10 py-5 bg-white text-slate-950 font-black rounded-2xl text-lg hover:bg-cosmic-glow transition-all shadow-[0_0_40px_rgba(56,189,248,0.4)] hover:scale-105 active:scale-95"
                        >
                            Build Your Account
                        </Link>
                        <Link
                            to="/login"
                            className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                        >
                            Already a Member <ChevronRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Core Pillars */}
            <section className="py-32 px-6 border-t border-white/5 bg-slate-900/20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="group">
                        <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-8 border border-sky-500/20 group-hover:bg-sky-500/20 transition-all">
                            <Box size={28} />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-4">Geometric Realism</h3>
                        <p className="text-slate-500 leading-relaxed">
                            Visualizing billions as tangible 3D mass. Every cube represents $1M, creating a physical sense of scale that numbers alone cannot convey.
                        </p>
                    </div>

                    <div className="group">
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-8 border border-purple-500/20 group-hover:bg-purple-500/20 transition-all">
                            <Zap size={28} />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-4">Real-time Velocity</h3>
                        <p className="text-slate-500 leading-relaxed">
                            Watch wealth accumulate in real-time. Our engine tracks earnings per second, revealing the metabolic rate of global financial empires.
                        </p>
                    </div>

                    <div className="group">
                        <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-8 border border-orange-500/20 group-hover:bg-orange-500/20 transition-all">
                            <BarChart3 size={28} />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-4">Grounded Analysis</h3>
                        <p className="text-slate-500 leading-relaxed">
                            Powered by Google Search Grounding to ensure every metric is verified against public filings and real-time market data.
                        </p>
                    </div>
                </div>
            </section>

            {/* Ecosystem Teaser */}
            <section className="py-40 px-6 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1">
                        <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter">
                            The Cosmic <br />
                            <span className="text-cosmic-accent">Product Universe.</span>
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 text-white">
                                    <Globe size={20} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white mb-1">Cryptography Hub</h4>
                                    <p className="text-slate-500">Tracking the frontier of decentralized wealth creation.</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 text-white">
                                    <Rocket size={20} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white mb-1">Startup Space</h4>
                                    <p className="text-slate-500">Accelerating approved projects through our venture ecosystem.</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 text-white">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white mb-1">Verified Community</h4>
                                    <p className="text-slate-500">Join elite forecasters in our monthly wealth tournaments.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full grid grid-cols-2 gap-4">
                        <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5 p-8 flex flex-col justify-end group hover:border-cosmic-accent/50 transition-all">
                            <div className="text-4xl font-black text-white mb-2">94%</div>
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prediction Accuracy</div>
                        </div>
                        <div className="aspect-[4/5] rounded-[3rem] bg-white/5 border border-white/10 p-8 flex flex-col justify-end mt-12 hover:bg-white/10 transition-all">
                            <ArrowUpRight className="text-cosmic-glow mb-4" size={32} />
                            <div className="text-lg font-bold text-white line-clamp-2">The only tool for geometric wealth analysis.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer / Final CTA */}
            <footer className="pt-40 pb-20 px-6 border-t border-white/5 text-center">
                <h3 className="text-4xl font-black text-white mb-12">Ready to Enter the Dimension?</h3>
                <Link
                    to="/signup"
                    className="inline-flex items-center gap-4 px-12 py-6 bg-cosmic-accent text-white font-black rounded-[2.5rem] text-xl hover:shadow-[0_0_50px_rgba(56,189,248,0.5)] transition-all"
                >
                    GET STARTED NOW <ChevronRight size={24} />
                </Link>
                <div className="mt-20 text-slate-600 text-xs font-bold uppercase tracking-[0.4em]">
                    &copy; 2026 COSMIC WEALTH VISUALIZER — ALL RIGHTS RESERVED
                </div>
            </footer>
        </div>
    );
};

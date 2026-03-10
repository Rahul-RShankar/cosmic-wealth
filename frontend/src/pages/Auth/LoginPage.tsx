import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../lib/api';

export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await loginUser(email, password);
            if (res.error) {
                setError(res.error);
            } else if (res.token && res.user) {
                login(res.token, res.user);
                navigate('/');
            }
        } catch (err) {
            setError('Connection failed. Please check your backend.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto pt-20 animate-in fade-in zoom-in duration-500">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-cosmic-accent/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-cosmic-accent/30 transition-all duration-700" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

                <div className="flex flex-col items-center mb-10 relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-tr from-cosmic-glow to-purple-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.3)] mb-6">
                        <Sparkles size={32} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">Welcome Back</h2>
                    <p className="text-slate-500 text-sm mt-2">Enter the cosmic dimension</p>
                </div>

                {error && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-sm mb-6 text-center animate-shake">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
                        <div className="relative group/input">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within/input:text-cosmic-accent transition-colors" size={18} />
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-cosmic-accent/30 focus:border-cosmic-accent/50 transition-all"
                                placeholder="name@domain.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Secure Password</label>
                        <div className="relative group/input">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within/input:text-cosmic-accent transition-colors" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-cosmic-accent/30 focus:border-cosmic-accent/50 transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-cosmic-accent to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-cosmic-accent/10 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50 mt-8"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                ACCESS ACCOUNT <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center relative z-10">
                    <p className="text-slate-500 text-sm">
                        New explorer?{' '}
                        <Link to="/signup" className="text-cosmic-accent font-bold hover:text-white transition-colors underline underline-offset-4 decoration-cosmic-accent/30">
                            Create Identity
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

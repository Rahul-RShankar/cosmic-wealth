import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { signupUser } from '../../lib/api';

export const SignupPage: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await signupUser(username, email, password);
            if (res.error) {
                setError(res.error);
            } else if (res.token && res.user) {
                login(res.token, res.user);
                navigate('/');
            }
        } catch (err) {
            setError('Identity creation failed. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto pt-16 animate-in fade-in zoom-in duration-500">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-purple-500/30 transition-all duration-700" />

                <div className="flex flex-col items-center mb-8 relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-cosmic-glow rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)] mb-6">
                        <UserPlus size={32} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">Join the Elite</h2>
                    <p className="text-slate-500 text-sm mt-2">Begin your wealth tracking journey</p>
                </div>

                {error && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-sm mb-6 text-center animate-shake">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Username</label>
                        <div className="relative group/input">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within/input:text-purple-400 transition-colors" size={18} />
                            <input
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 transition-all"
                                placeholder="AstroExplorer"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
                        <div className="relative group/input">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within/input:text-purple-400 transition-colors" size={18} />
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 transition-all"
                                placeholder="name@domain.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Secure Password</label>
                        <div className="relative group/input">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within/input:text-purple-400 transition-colors" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-purple-600 to-cosmic-accent hover:from-purple-500 hover:to-sky-400 text-white font-black py-4 rounded-2xl shadow-lg shadow-purple-500/10 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50 mt-6"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                INITIALIZE PROFILE <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center relative z-10">
                    <p className="text-slate-500 text-sm">
                        Already have an identity?{' '}
                        <Link to="/login" className="text-purple-400 font-bold hover:text-white transition-colors underline underline-offset-4 decoration-purple-400/30">
                            Access Dimension
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

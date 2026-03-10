import React from 'react';
import { User, MessageSquare, TrendingUp, Sparkles, Bell, Plus, Image as ImageIcon, Search as SearchIcon, Github, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DiscoveryFeed } from '../../components/Social/DiscoveryFeed';

export const SocialDashboard: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = React.useState('');
    const [isSearching, setIsSearching] = React.useState(false);
    const [error, setError] = React.useState('');

    const stats = { followers: 128, following: 256, visions: 14 };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setError('');
        try {
            const response = await fetch(`http://localhost:3001/api/users/search/github?q=${encodeURIComponent(searchQuery)}`);
            const data = await response.json();

            if (response.ok && data.username) {
                navigate(`/profile/${data.username}`);
            } else {
                setError(data.error || 'Connection not found in this sector.');
                setTimeout(() => setError(''), 3000);
            }
        } catch (err) {
            setError('Signal transmission failed.');
            setTimeout(() => setError(''), 3000);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* LEFT SIDEBAR - Profile Summary */}
            <div className="lg:w-80 space-y-6">
                <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-cosmic-glow to-purple-500 opacity-20" />
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-3xl font-black text-cosmic-accent mb-4 shadow-xl">
                            {user?.username.substring(0, 2).toUpperCase()}
                        </div>
                        <h3 className="text-xl font-black text-white">{user?.username}</h3>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">Master Visionary</p>

                        <div className="grid grid-cols-3 gap-4 w-full border-t border-white/5 pt-6">
                            <div className="text-center">
                                <div className="text-lg font-black text-white">{stats.followers}</div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase">Followers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-black text-white">{stats.following}</div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase">Following</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-black text-white">{stats.visions}</div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase">Visions</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-6 space-y-2">
                    <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all font-bold text-sm">
                        <Bell size={18} /> Notifications
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all font-bold text-sm">
                        <User size={18} /> My Profile
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all font-bold text-sm">
                        <MessageSquare size={18} /> Inbox
                    </button>
                </div>
            </div>

            {/* MAIN FEED - Social Stream */}
            <div className="flex-1 space-y-8">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="relative group">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                        <Github size={20} className="text-slate-500 group-focus-within:text-cosmic-glow transition-colors" />
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search visionaries by GitHub URL or username..."
                        className="w-full bg-slate-900/60 border border-white/5 rounded-[2rem] py-5 pl-16 pr-24 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cosmic-glow/50 focus:bg-slate-900 transition-all font-bold"
                    />
                    <div className="absolute inset-y-2 right-2 flex items-center">
                        <button
                            type="submit"
                            disabled={isSearching}
                            className="h-full px-6 rounded-[1.5rem] bg-cosmic-glow text-slate-950 font-black text-xs uppercase tracking-widest hover:scale-105 transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            {isSearching ? <Loader2 size={14} className="animate-spin" /> : <SearchIcon size={14} />}
                            {isSearching ? 'Scanning' : 'Resolve'}
                        </button>
                    </div>
                    {error && (
                        <div className="absolute -bottom-10 left-6 text-[10px] font-black text-rose-500 uppercase tracking-widest animate-in fade-in slide-in-from-top-2">
                            {error}
                        </div>
                    )}
                </form>

                {/* Create Post Card */}
                <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-6">
                    <div className="flex gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-cosmic-accent font-black">
                            {user?.username.substring(0, 1)}
                        </div>
                        <button className="flex-1 bg-slate-950/50 border border-white/5 rounded-2xl px-6 py-3 text-left text-slate-500 font-medium hover:bg-slate-950 transition-all">
                            What's the current frequency, {user?.username}?
                        </button>
                    </div>
                    <div className="flex gap-2 border-t border-white/5 pt-4">
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-white/5 text-slate-400 font-bold text-xs">
                            <ImageIcon size={16} className="text-emerald-400" /> Media
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-white/5 text-slate-400 font-bold text-xs">
                            <TrendingUp size={16} className="text-cosmic-glow" /> Milestone
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-white/5 text-slate-400 font-bold text-xs">
                            <Sparkles size={16} className="text-purple-400" /> Thought
                        </button>
                    </div>
                </div>

                <DiscoveryFeed />
            </div>

            {/* RIGHT SIDEBAR - Contacts & Suggested */}
            <div className="lg:w-80 space-y-6">
                <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-8">
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
                        Suggested Contacts <Plus size={14} className="cursor-pointer hover:text-white" />
                    </h4>
                    <div className="space-y-6">
                        {[
                            { name: 'Satoshi_Dev', role: 'Architect' },
                            { name: 'Cosmic_Queen', role: 'Visionary' },
                            { name: 'Neutron_Star', role: 'Quant' }
                        ].map((person) => (
                            <div key={person.name} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                                        {person.name[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm font-black text-white">{person.name}</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase">{person.role}</div>
                                    </div>
                                </div>
                                <button className="p-2 bg-white/5 rounded-lg text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all">
                                    <Plus size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8">
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Active Threads</h4>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                            <span className="text-sm font-bold text-slate-300">Project_Omega</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all">
                            <div className="w-3 h-3 rounded-full bg-slate-700" />
                            <span className="text-sm font-bold text-slate-500">Ether_Architect</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

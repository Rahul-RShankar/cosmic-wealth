import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Bitcoin,
    Lightbulb,
    Trophy,
    Rocket,
    ChevronLeft,
    ChevronRight,
    Home,
    Sparkles,
    User,
    MessageSquare
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleCollapse }) => {
    const { user } = useAuth();
    const navItems = [
        { icon: Home, label: 'Feed', path: '/' },
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: MessageSquare, label: 'Messages', path: '/messages' },
        { icon: Sparkles, label: 'Visualizer', path: '/visualizer' },
        { icon: Bitcoin, label: 'Cryptography', path: '/crypto' },
        { icon: Lightbulb, label: 'Experiments', path: '/experiments' },
        { icon: Trophy, label: 'Tournaments', path: '/tournaments' },
        { icon: Rocket, label: 'Startup Space', path: '/startups' },
        { icon: User, label: 'My Profile', path: `/profile/${user?.username}` },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-screen bg-slate-900/80 backdrop-blur-2xl border-r border-white/5 transition-all duration-500 z-50 flex flex-col ${isCollapsed ? 'w-20' : 'w-64'}`}
        >
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cosmic-glow to-purple-500 flex-shrink-0 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                    <Sparkles size={16} className="text-white" />
                </div>
                {!isCollapsed && (
                    <span className="font-black text-white tracking-tighter text-lg animate-in fade-in duration-500">
                        COSMIC
                    </span>
                )}
            </div>

            <nav className="flex-1 px-3 py-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group
                            ${isActive
                                ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]'
                                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}
                        `}
                    >
                        <item.icon size={20} className="flex-shrink-0" />
                        {!isCollapsed && (
                            <span className="font-bold text-sm tracking-wide animate-in slide-in-from-left-2 duration-300">
                                {item.label}
                            </span>
                        )}
                        {isCollapsed && (
                            <div className="absolute left-20 bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap shadow-xl border border-white/10">
                                {item.label}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={toggleCollapse}
                className="m-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-all flex items-center justify-center border border-white/5"
            >
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
        </aside>
    );
};

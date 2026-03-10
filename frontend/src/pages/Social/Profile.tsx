import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Edit2, Check, Camera, MessageSquare, UserPlus, UserMinus, Rocket, TrendingUp, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DiscoveryFeed } from '../../components/Social/DiscoveryFeed';

export const Profile: React.FC = () => {
    const { username } = useParams();
    const { user: currentUser, token } = useAuth();
    const [profileData, setProfileData] = useState<any>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);

    const [activeTab, setActiveTab] = useState<'Activity' | 'Visions' | 'Repositories'>('Activity');
    const [repos, setRepos] = useState<any[]>([]);
    const [isLoadingRepos, setIsLoadingRepos] = useState(false);

    const [editForm, setEditForm] = useState({
        bio: '',
        avatar_url: '',
        banner_url: '',
        github_username: '',
        social_links: { twitter: '', github: '', website: '' }
    });

    const isOwnProfile = currentUser?.username.toLowerCase() === username?.toLowerCase();

    const fetchProfile = async () => {
        try {
            const response = await fetch(`http://localhost:3001/api/users/${username}`);
            const data = await response.json();
            setProfileData(data);
            setEditForm({
                bio: data.profile?.bio || '',
                avatar_url: data.profile?.avatar_url || '',
                banner_url: data.profile?.banner_url || '',
                github_username: data.profile?.github_username || '',
                social_links: JSON.parse(data.profile?.social_links || '{}')
            });
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchRepos = async () => {
        if (!username) return;
        setIsLoadingRepos(true);
        console.log(`Fetching repos for ${username}...`);
        try {
            const response = await fetch(`http://localhost:3001/api/users/${username}/repos`);
            if (!response.ok) {
                const err = await response.json();
                console.error('Repo fetch response error:', err);
                return;
            }
            const data = await response.json();
            console.log('Repos fetched:', data);
            setRepos(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to fetch repos:', error);
        } finally {
            setIsLoadingRepos(false);
        }
    };

    useEffect(() => {
        fetchProfile();
        fetchRepos();
    }, [username]);

    const handleFollowToggle = async () => {
        if (!profileData) return;
        try {
            const response = await fetch(`http://localhost:3001/api/users/follow/${profileData.id}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setIsFollowing(data.status === 'followed');
            fetchProfile(); // Refresh stats
        } catch (error) {
            console.error('Follow failed:', error);
        }
    };

    const handleSaveProfile = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/users/profile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editForm)
            });
            if (response.ok) {
                setIsEditing(false);
                fetchProfile();
                fetchRepos(); // Refresh repos after save
            } else {
                const err = await response.json();
                console.error('Save failed response:', err);
                alert(`Save failed: ${err.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Save failed:', error);
            alert('Save failed. Check console for details.');
        }
    };

    if (isLoading) return <div className="p-20 text-center animate-pulse text-slate-500 font-black uppercase tracking-widest">Reconstructing Identity...</div>;
    if (!profileData) return <div className="p-20 text-center text-slate-500">Anomaly Detected: Identity not found in this dimension.</div>;

    return (
        <div className="w-full max-w-6xl mx-auto animate-in fade-in duration-700">
            {/* Header / Banner Area */}
            <div className="relative group rounded-[3rem] overflow-hidden mb-8 border border-white/5">
                <div className="h-64 sm:h-80 bg-slate-900 overflow-hidden relative">
                    {editForm.banner_url ? (
                        <img src={editForm.banner_url} className="w-full h-full object-cover opacity-60" alt="Banner" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-slate-950 via-slate-900 to-purple-900/30" />
                    )}
                    {isEditing && (
                        <button className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera size={24} className="mr-2" /> Change Cover
                        </button>
                    )}
                </div>

                <div className="absolute -bottom-16 left-8 sm:left-12 flex items-end gap-6 z-20">
                    <div className="relative group/avatar">
                        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[2.5rem] bg-slate-800 border-8 border-slate-950 flex items-center justify-center text-5xl font-black text-cosmic-accent shadow-2xl overflow-hidden">
                            {editForm.avatar_url ? (
                                <img src={editForm.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
                            ) : (
                                profileData.username.substring(0, 2).toUpperCase()
                            )}
                        </div>
                        {isEditing && (
                            <div className="absolute inset-0 bg-black/60 rounded-[2.5rem] flex items-center justify-center text-white opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                                <Camera size={20} />
                            </div>
                        )}
                    </div>

                    <div className="pb-4 hidden sm:block">
                        <h1 className="text-4xl font-black text-white tracking-tighter mb-1">{profileData.username}</h1>
                        <p className="text-slate-400 font-bold text-sm tracking-wide lowercase">@{profileData.username}</p>
                    </div>
                </div>
            </div>

            <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Col - Bio & Stats */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-lg font-black text-white uppercase tracking-tighter">Bio-Scanner</h2>
                            {isOwnProfile && (
                                <button
                                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                                    className={`p-2 rounded-xl border border-white/10 transition-all ${isEditing ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-white/5 text-slate-500 hover:text-white'}`}
                                >
                                    {isEditing ? <Check size={18} /> : <Edit2 size={18} />}
                                </button>
                            )}
                        </div>

                        {isEditing ? (
                            <textarea
                                value={editForm.bio}
                                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                                className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:border-cosmic-glow font-medium mb-4"
                                rows={4}
                                placeholder="Describe your cosmic vision..."
                            />
                        ) : (
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                                {profileData.profile?.bio || 'This visionary has not yet broadcasted a manifesto.'}
                            </p>
                        )}

                        {isEditing && (
                            <div className="space-y-4 mb-6">
                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">External Nodes</h3>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-slate-900 rounded-lg">
                                        <Rocket size={12} className="text-cosmic-glow" />
                                    </div>
                                    <input
                                        type="text"
                                        value={editForm.github_username}
                                        onChange={(e) => setEditForm({ ...editForm, github_username: e.target.value })}
                                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-xs text-white placeholder:text-slate-700 focus:outline-none focus:border-cosmic-glow font-bold"
                                        placeholder="GitHub Username"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-4 pt-6 border-t border-white/5">
                            <div className="flex items-center gap-3 text-slate-500 font-bold text-xs uppercase tracking-widest">
                                <Calendar size={14} className="text-cosmic-glow" /> Joined {new Date(profileData.created_at).toLocaleDateString([], { month: 'long', year: 'numeric' })}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            {!isOwnProfile && (
                                <>
                                    <button
                                        onClick={handleFollowToggle}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-xs uppercase transition-all ${isFollowing ? 'bg-slate-800 text-slate-400 border border-white/5' : 'bg-cosmic-glow text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.2)]'}`}
                                    >
                                        {isFollowing ? <UserMinus size={16} /> : <UserPlus size={16} />}
                                        {isFollowing ? 'Unlink' : 'Connect'}
                                    </button>
                                    <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-2xl font-black text-xs uppercase text-white transition-all">
                                        <MessageSquare size={16} /> Signal
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="bg-slate-800/20 border border-white/5 rounded-[2.5rem] p-8">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Metrics</h3>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center group">
                                <span className="text-sm font-bold text-slate-400 flex items-center gap-2 group-hover:text-white transition-colors">
                                    <TrendingUp size={14} className="text-emerald-400" /> Followers
                                </span>
                                <span className="text-lg font-black text-white">{profileData.stats.followers}</span>
                            </div>
                            <div className="flex justify-between items-center group">
                                <span className="text-sm font-bold text-slate-400 flex items-center gap-2 group-hover:text-white transition-colors">
                                    <Rocket size={14} className="text-purple-400" /> Visions
                                </span>
                                <span className="text-lg font-black text-white">{profileData.stats.visions}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-8">
                    <div className="flex gap-4 p-1 bg-slate-950/50 border border-white/5 rounded-2xl w-fit">
                        {['Activity', 'Visions', 'Repositories'].map((tab: any) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-slate-950 shadow-lg' : 'text-slate-500 hover:text-white'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'Activity' && <DiscoveryFeed />}

                    {activeTab === 'Repositories' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {isLoadingRepos ? (
                                <div className="col-span-full py-20 text-center text-slate-600 font-black text-xs uppercase tracking-[0.3em] animate-pulse">Scanning Repositories...</div>
                            ) : repos.length > 0 ? (
                                repos.map((repo) => (
                                    <a
                                        key={repo.id}
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group bg-slate-900/40 border border-white/5 p-6 rounded-[2rem] hover:bg-slate-900/60 hover:border-cosmic-glow/30 transition-all shadow-xl flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="text-white font-black text-lg group-hover:text-cosmic-glow transition-colors">{repo.name}</h4>
                                                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-slate-400">
                                                    <TrendingUp size={10} className="text-emerald-400" /> {repo.stargazers_count}
                                                </div>
                                            </div>
                                            <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6 line-clamp-2">
                                                {repo.description || 'No blueprint description provided for this node.'}
                                            </p>
                                        </div>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <span className="text-[10px] font-black text-cosmic-accent uppercase tracking-widest">
                                                {repo.language || 'Protocol'}
                                            </span>
                                            <Edit2 size={12} className="text-slate-700 group-hover:text-white transition-colors" />
                                        </div>
                                    </a>
                                ))
                            ) : (
                                <div className="col-span-full py-20 bg-slate-950/30 border border-dashed border-white/5 rounded-[3rem] text-center">
                                    <Rocket size={40} className="mx-auto text-slate-800 mb-6" />
                                    <p className="text-slate-500 font-bold text-sm">No synchronized repositories found in this sector.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'Visions' && (
                        <div className="py-20 text-center bg-slate-950/30 border border-dashed border-white/5 rounded-[3rem]">
                            <p className="text-slate-500 font-bold text-sm">This module is under construction.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

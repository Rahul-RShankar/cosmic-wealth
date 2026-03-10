import React, { useEffect, useState } from 'react';
import { Newspaper, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';

interface NewsItem {
    id: string;
    title: string;
    link: string;
    pubDate: string;
    source: string;
    summary: string;
    imageUrl?: string;
}

export const NewsPage: React.FC = () => {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNews = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('http://localhost:3001/api/news');
            const data = await response.json();
            if (data.success) {
                setNews(data.data);
            } else {
                setError(data.error || 'Failed to fetch news');
            }
        } catch (err: any) {
            setError(err.message || 'Failed to connect to news service');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNews();
        // Poll every 60 seconds
        const interval = setInterval(fetchNews, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] flex items-center justify-center">
                        <Newspaper size={24} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">Financial Terminal</h1>
                        <p className="text-slate-400 text-sm">Real-time market news and insights</p>
                    </div>
                </div>
                <button
                    onClick={fetchNews}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded-lg text-slate-300 transition-colors border border-slate-700"
                >
                    <RefreshCw size={16} className={loading ? 'animate-spin text-indigo-400' : 'text-indigo-400'} />
                    <span>{loading ? 'Updating...' : 'Refresh'}</span>
                </button>
            </div>

            {error && (
                <div className="w-full p-4 mb-8 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                    <AlertCircle size={20} />
                    <p>{error}</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((item) => (
                    <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(79,70,229,0.1)]"
                    >
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <span className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/20">
                                    {item.source}
                                </span>
                                <span className="text-xs text-slate-500">
                                    {new Date(item.pubDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-100 mb-3 group-hover:text-indigo-300 transition-colors line-clamp-3">
                                {item.title}
                            </h3>
                            {item.summary && (
                                <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-grow">
                                    {item.summary.replace(/<[^>]*>?/gm, '').trim()}
                                </p>
                            )}
                            <div className="mt-auto pt-4 flex items-center text-xs text-indigo-400 font-medium group-hover:text-indigo-300">
                                Read Full Story <ExternalLink size={14} className="ml-1" />
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {!loading && news.length === 0 && !error && (
                <div className="text-center py-20 text-slate-500 flex flex-col items-center">
                    <Newspaper size={48} className="mb-4 opacity-20" />
                    <p>No news items discovered right now.</p>
                </div>
            )}
        </div>
    );
};

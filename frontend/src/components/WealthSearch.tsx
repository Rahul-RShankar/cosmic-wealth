import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { fetchWealthData } from '../lib/api';
import type { WealthData } from '../lib/api';

interface WealthSearchProps {
    onDataFetched: (data: WealthData) => void;
}

export const WealthSearch: React.FC<WealthSearchProps> = ({ onDataFetched }) => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const data = await fetchWealthData(query);
            onDataFetched(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-4">
            <form onSubmit={handleSearch} className="relative group">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a billionaire (e.g. Elon Musk, Zuckerberg)"
                    className="w-full bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-cosmic-accent focus:border-transparent transition-all shadow-lg text-lg"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-cosmic-accent hover:bg-sky-400 text-white rounded-full transition-colors disabled:opacity-50"
                >
                    {loading ? <Loader2 size={24} className="animate-spin" /> : <Search size={24} />}
                </button>
            </form>
            {error && <p className="text-red-400 text-center">{error}</p>}
        </div>
    );
};

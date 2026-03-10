import Parser from 'rss-parser';

type CustomFeed = { title: string };
type CustomItem = { title: string; link: string; pubDate: string; contentSnippet: string; content?: string; enclosure?: { url: string }; guid?: string };

const parser = new Parser<CustomFeed, CustomItem>();

const RSS_FEEDS = [
    { name: 'Yahoo Finance', url: 'https://finance.yahoo.com/news/rssindex' },
    { name: 'CNBC', url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664' },
    { name: 'Investing.com', url: 'https://www.investing.com/rss/news_25.rss' },
    { name: 'WSJ Markets', url: 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml' },
];

export interface NewsItem {
    id: string;
    title: string;
    link: string;
    pubDate: string;
    source: string;
    summary: string;
    imageUrl?: string;
}

export const getLatestNews = async (): Promise<NewsItem[]> => {
    let allNews: NewsItem[] = [];

    await Promise.all(RSS_FEEDS.map(async (feed) => {
        try {
            const parsed = await parser.parseURL(feed.url);
            const items = parsed.items.map(item => {
                let imageUrl;
                if (item.enclosure && item.enclosure.url) {
                    imageUrl = item.enclosure.url;
                }
                return {
                    id: item.guid || item.link || Math.random().toString(),
                    title: item.title,
                    link: item.link,
                    pubDate: item.pubDate || new Date().toISOString(),
                    source: feed.name,
                    summary: item.contentSnippet || item.content || '',
                    imageUrl
                } as NewsItem;
            });
            allNews = [...allNews, ...items];
        } catch (error) {
            console.error(`Failed to fetch RSS feed from ${feed.name}:`, error);
        }
    }));

    // Sort by Date descending
    allNews.sort((a, b) => {
        const dateA = new Date(a.pubDate).getTime();
        const dateB = new Date(b.pubDate).getTime();
        // Fallback for invalid dates
        if (isNaN(dateA)) return 1;
        if (isNaN(dateB)) return -1;
        return dateB - dateA;
    });

    return allNews.slice(0, 50); // limit to latest 50
};

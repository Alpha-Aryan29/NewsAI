import { useQuery } from '@tanstack/react-query';

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  image?: string;
  category?: string;
}

const GNEWS_SEARCH = 'https://gnews.io/api/v4/search';
const GNEWS_TOP = 'https://gnews.io/api/v4/top-headlines';

const mapLang = (lang: 'en' | 'hi' | 'mr') => {
  // GNews supports 'en','hi','mr'
  return lang;
};

async function fetchNews(query: string, lang: 'en' | 'hi' | 'mr', apiKey?: string): Promise<NewsItem[]> {
  if (!apiKey) return [];
  // If query provided → use /search; else use /top-headlines with country=IN by default
  const isSearch = Boolean(query && query.trim());
  const url = new URL(isSearch ? GNEWS_SEARCH : GNEWS_TOP);
  if (isSearch) {
    url.searchParams.set('q', query);
    url.searchParams.set('lang', mapLang(lang));
  } else {
    url.searchParams.set('lang', mapLang(lang));
    url.searchParams.set('country', 'in'); // Prefer India when no specific query
    // You can also add `topic` here (e.g., technology, sports) if needed
  }
  url.searchParams.set('max', '30');
  url.searchParams.set('apikey', apiKey);
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`News fetch failed: ${res.status}`);
  const data = await res.json();
  const articles = (data?.articles ?? []) as any[];
  return articles.map((a) => ({
    id: a.url,
    title: a.title,
    description: a.description,
    url: a.url,
    source: a.source?.name || 'GNews',
    publishedAt: a.publishedAt,
    image: a.image,
  }));
}

export function useNews(query: string, lang: 'en' | 'hi' | 'mr') {
  const apiKey = import.meta.env.VITE_GNEWS_API_KEY as string | undefined;
  return useQuery({
    queryKey: ['news', query, lang, Boolean(apiKey)],
    queryFn: () => fetchNews(query, lang, apiKey),
    staleTime: 60_000,
    enabled: Boolean(apiKey),
    retry: 1,
  });
}









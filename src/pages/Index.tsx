import { useEffect, useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import NewsCard from '@/components/NewsCard';
import CategoryFilter from '@/components/CategoryFilter';
import { mockNewsArticles, Category } from '@/data/newsData';
import { useNews } from '@/hooks/useNews';
import { TrendingUp } from 'lucide-react';

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedArticles, setSavedArticles] = useState<Set<string>>(new Set());
  // Simple i18n: read header's persisted language for headings
  const [lang, setLang] = useState<'en' | 'hi' | 'mr'>((localStorage.getItem('newsai-lang') as 'en' | 'hi' | 'mr') || 'en');
  const { data: liveNews = [], isLoading, isError } = useNews('', lang);

  const handleSaveArticle = (id: string) => {
    setSavedArticles((prev) => {
      const newSaved = new Set(prev);
      if (newSaved.has(id)) {
        newSaved.delete(id);
      } else {
        newSaved.add(id);
      }
      return newSaved;
    });
  };

  const filteredArticles = useMemo(() => {
    const base = liveNews.length ? liveNews.map((n, i) => ({
      id: n.id || String(i),
      title: n.title,
      summary: n.description,
      category: (selectedCategory !== 'All' ? selectedCategory : 'Technology') as Category,
      source: n.source,
      timestamp: new Date(n.publishedAt).toLocaleString(),
      url: n.url,
      trending: i < 6,
    })) : mockNewsArticles;

    let filtered = base;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((article) => article.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery, liveNews]);

  const trendingArticles = useMemo(() => {
    const base = filteredArticles;
    return base.filter((a) => a.trending).slice(0, 6);
  }, [filteredArticles]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'en' | 'hi' | 'mr'>).detail;
      if (detail) setLang(detail);
    };
    window.addEventListener('newsai-lang-change', handler as EventListener);
    return () => window.removeEventListener('newsai-lang-change', handler as EventListener);
  }, []);
  const dict = {
    en: { trending: 'Trending Now', latest: 'Latest News', results: 'Search Results', articles: 'articles' },
    hi: { trending: 'ट्रेंडिंग', latest: 'ताज़ा समाचार', results: 'खोज परिणाम', articles: 'लेख' },
    mr: { trending: 'ट्रेंडिंग', latest: 'ताज्या बातम्या', results: 'शोध निकाल', articles: 'लेख' },
  } as const;
  const t = dict[lang];

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={setSearchQuery} />
      
      <main className="flex-1">
        <Hero />

        {/* Trending Section */}
        {trendingArticles.length > 0 && selectedCategory === 'All' && !searchQuery && (
          <section className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">{t.trending}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onSave={handleSaveArticle}
                  isSaved={savedArticles.has(article.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Main News Feed */}
        <section id="news-feed" className="container mx-auto px-4 py-12">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl md:text-3xl font-bold">
                {searchQuery ? t.results : selectedCategory === 'All' ? t.latest : `${selectedCategory} News`}
              </h2>
              <p className="text-muted-foreground">
                {filteredArticles.length} {t.articles}
              </p>
            </div>

            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {isLoading ? (
              <div className="text-center py-12 text-muted-foreground">Loading news…</div>
            ) : isError ? (
              <div className="text-center py-12 text-destructive">Failed to load news. Showing sample articles.</div>
            ) : filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article, index) => (
                  <div key={article.id} style={{ animationDelay: `${index * 0.1}s` }}>
                    <NewsCard
                      article={article}
                      onSave={handleSaveArticle}
                      isSaved={savedArticles.has(article.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">{lang === 'hi' ? 'कोई लेख नहीं मिला।' : lang === 'mr' ? 'कुठलेही लेख आढळले नाहीत.' : 'No articles found.'}</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  RefreshCw,
  Lock,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {NewsArticle, NewsCategory} from '../types/news';

interface NewsPageProps {
  onBackHome: () => void;
  onOpenAdmin: () => void;
  onOpenArticle: (articleId: string) => void;
}

const CATEGORIES: Array<'All' | NewsCategory> = [
  'All',
  'Company',
  'Brand',
  'Product',
  'Press',
];

function formatNewsDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function NewsPage({
  onBackHome,
  onOpenAdmin,
  onOpenArticle,
}: NewsPageProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>(
    'All',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const loadArticles = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/news');
      if (!response.ok) {
        throw new Error('Unable to load news updates.');
      }
      const data = (await response.json()) as {articles?: NewsArticle[]};
      setArticles(Array.isArray(data.articles) ? data.articles : []);
    } catch {
      setError('Could not load news updates right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadArticles();
  }, []);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-14 lg:py-20 bg-white text-black min-h-[75vh] border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-black/15">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border border-black/25 text-black bg-white hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Panel</span>
          </button>
        </div>

        {/* Page Title */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-normal uppercase tracking-widest text-neutral-600 mb-3">
            {COMPANY_INFO.name} · Press & Updates
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold text-black tracking-tight mb-4"
            style={{textWrap: 'balance'}}
          >
            News & Corporate Announcements
          </h1>
          <p className="text-sm sm:text-base font-normal text-neutral-700 leading-relaxed">
            Official garments manufacturing updates, brand announcements, career
            development programs, and technology dispatches from{' '}
            {COMPANY_INFO.name}, Valanchery, Kerala.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-black/15">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter news by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-neutral-700 border-black/25 hover:border-black hover:text-black'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news..."
              aria-label="Search news articles"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-black/25 text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="p-7 bg-neutral-50 border border-black/15 animate-pulse space-y-4"
              >
                <div className="h-3 w-32 bg-black/10" />
                <div className="h-6 w-full bg-black/15" />
                <div className="h-4 w-5/6 bg-black/10" />
                <div className="h-4 w-2/3 bg-black/10" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="p-8 bg-neutral-50 border border-black/25 text-center space-y-4">
            <p className="text-sm font-normal text-neutral-800">{error}</p>
            <button
              type="button"
              onClick={() => void loadArticles()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredArticles.length === 0 && (
          <div className="p-12 bg-neutral-50 border border-black/15 text-center space-y-3">
            <h2 className="text-lg font-bold text-black">
              No News Updates Found
            </h2>
            <p className="text-sm font-normal text-neutral-600">
              {articles.length === 0
                ? 'No articles have been published yet. Publish updates from the Admin Panel.'
                : 'No published articles match your current filter or search.'}
            </p>
            {articles.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest border border-black/30 text-black bg-white hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* News Grid */}
        {!loading && !error && filteredArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="p-7 bg-neutral-50 border border-black/15 flex flex-col justify-between hover:border-black/45 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-normal text-neutral-600 mb-3">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time
                      dateTime={article.publishedDate}
                      className="tabular-nums"
                    >
                      {formatNewsDate(article.publishedDate)}
                    </time>
                  </div>

                  <h2 className="text-lg font-bold text-black leading-snug mb-3">
                    {article.title}
                  </h2>

                  <p className="text-sm font-normal text-neutral-700 leading-relaxed mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-neutral-600 transition-colors cursor-pointer"
                  >
                    <span>Read Full Update</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

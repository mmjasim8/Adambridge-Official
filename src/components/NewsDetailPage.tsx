import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, Lock} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {NewsArticle} from '../types/news';

interface NewsDetailPageProps {
  articleId: string;
  onBackToNews: () => void;
  onOpenArticle: (articleId: string) => void;
  onOpenAdmin: () => void;
}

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

export default function NewsDetailPage({
  articleId,
  onBackToNews,
  onOpenArticle,
  onOpenAdmin,
}: NewsDetailPageProps) {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadArticle = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/news');
        if (!res.ok) {
          throw new Error('Unable to load news article.');
        }
        const data = (await res.json()) as {articles?: NewsArticle[]};
        const allArticles = Array.isArray(data.articles) ? data.articles : [];
        const matched = allArticles.find((item) => item.id === articleId);
        if (active) {
          if (matched) {
            setArticle(matched);
            setRelatedArticles(
              allArticles.filter((item) => item.id !== matched.id).slice(0, 3),
            );
          } else {
            setArticle(null);
            setError('This news update is unavailable or has been removed.');
          }
        }
      } catch {
        if (active) {
          setError('Could not load this news update right now.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadArticle();
    return () => {
      active = false;
    };
  }, [articleId]);

  return (
    <section className="py-14 lg:py-20 bg-white text-black min-h-[75vh] border-b border-black/15">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-black/15">
          <button
            type="button"
            onClick={onBackToNews}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News</span>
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

        {loading && (
          <div className="max-w-3xl space-y-5 animate-pulse py-6">
            <div className="h-4 w-40 bg-black/10" />
            <div className="h-10 w-full bg-black/15" />
            <div className="h-5 w-5/6 bg-black/10" />
            <div className="h-32 w-full bg-black/10" />
          </div>
        )}

        {!loading && (error || !article) && (
          <div className="p-10 bg-neutral-50 border border-black/20 text-center space-y-4">
            <h1 className="text-2xl font-bold text-black">
              News Update Not Found
            </h1>
            <p className="text-sm font-normal text-neutral-600">
              {error || 'The requested news article could not be found.'}
            </p>
            <button
              type="button"
              onClick={onBackToNews}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All News</span>
            </button>
          </div>
        )}

        {!loading && article && (
          <>
            {/* Full Article Content */}
            <article className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-neutral-600 mb-4">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.publishedDate} className="tabular-nums">
                  {formatNewsDate(article.publishedDate)}
                </time>
              </div>

              <h1
                className="text-3xl sm:text-5xl font-bold text-black leading-tight tracking-tight mb-6"
                style={{textWrap: 'balance'}}
              >
                {article.title}
              </h1>

              <p className="text-base sm:text-lg font-normal text-neutral-700 leading-relaxed pb-8 mb-8 border-b border-black/15">
                {article.summary}
              </p>

              <div className="space-y-5 text-base font-normal text-neutral-800 leading-relaxed mb-12">
                {article.content
                  .split(/\n{2,}/)
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index} className="whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/15">
                <span className="text-xs font-normal uppercase tracking-widest text-neutral-600">
                  {COMPANY_INFO.name} · Valanchery, Kerala
                </span>

                <button
                  type="button"
                  onClick={onBackToNews}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All News Updates</span>
                </button>
              </div>
            </article>

            {/* More News Updates */}
            {relatedArticles.length > 0 && (
              <div className="mt-16 pt-12 border-t border-black/15">
                <h2 className="text-sm font-bold uppercase tracking-widest text-black mb-6">
                  More Corporate Updates
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((item) => (
                    <article
                      key={item.id}
                      className="p-6 bg-neutral-50 border border-black/15 flex flex-col justify-between hover:border-black/45 transition-colors"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-normal text-neutral-600 mb-2.5">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <time
                            dateTime={item.publishedDate}
                            className="tabular-nums"
                          >
                            {formatNewsDate(item.publishedDate)}
                          </time>
                        </div>
                        <h3 className="text-base font-bold text-black leading-snug mb-3">
                          {item.title}
                        </h3>
                      </div>

                      <div className="pt-4 border-t border-black/10">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(item.id)}
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-neutral-600 transition-colors cursor-pointer"
                        >
                          <span>Read Full Update</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

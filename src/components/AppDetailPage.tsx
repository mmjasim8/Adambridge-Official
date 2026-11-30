import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Smartphone,
  X,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {AppEntry} from '../types/news';

interface AppDetailPageProps {
  appId: string;
  onBackToAppStore: () => void;
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '—';
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function AppDetailPage({
  appId,
  onBackToAppStore,
}: AppDetailPageProps) {
  const [app, setApp] = useState<AppEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const loadApp = async () => {
      if (!appId) {
        setError('Application not found.');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/apps/${encodeURIComponent(appId)}`);
        if (!res.ok) {
          if (active) {
            setError('This application is unavailable or has been removed.');
            setApp(null);
          }
          return;
        }
        const data = (await res.json()) as {app?: AppEntry};
        if (active) {
          if (data.app) {
            setApp(data.app);
          } else {
            setError('Application not found.');
          }
        }
      } catch {
        if (active) {
          setError('Unable to load application details.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadApp();
    return () => {
      active = false;
    };
  }, [appId]);

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-[#2b2633] text-white py-28 min-h-[70vh] flex items-center justify-center">
        <p className="text-sm font-normal text-neutral-200">
          Loading application details...
        </p>
      </section>
    );
  }

  if (error || !app) {
    return (
      <section className="bg-white text-black py-24 min-h-[65vh] border-b border-black/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-black mb-3">
            Application Not Found
          </h1>
          <p className="text-sm font-normal text-neutral-600 mb-8">
            {error || 'The requested APK package could not be located.'}
          </p>
          <button
            type="button"
            onClick={onBackToAppStore}
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white hover:bg-[#be2144] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to App Store</span>
          </button>
        </div>
      </section>
    );
  }

  const screenshotCount = app.screenshots.length;

  return (
    <div className="bg-white text-black">
      {/* SECTION 1: Twilight Atmospheric Hero matching App Store Theme */}
      <section className="relative overflow-hidden bg-[#2b2633] text-white py-14 lg:py-20">
        <img
          src="/src/assets/images/appstore_twilight_ridge_1795940522579.jpg"
          alt="Twilight mountain backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2b2434]/75 via-[#3b3040]/60 to-[#1c1822]/90"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToAppStore}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-200 hover:text-white transition-colors mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to App Store</span>
          </button>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-10">
            {/* Uploaded App Icon */}
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-white/95 p-2 flex items-center justify-center shadow-2xl shrink-0 overflow-hidden">
              {app.iconUrl ? (
                <img
                  src={app.iconUrl}
                  alt={app.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <Smartphone
                  className="w-14 h-14 text-black"
                  strokeWidth={1.75}
                />
              )}
            </div>

            <div className="text-center md:text-left flex-1">
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-300 mb-2">
                {COMPANY_INFO.name} · Official Android Build
              </p>
              <h1
                className="text-3xl sm:text-5xl font-bold tracking-wide text-white"
                style={{textWrap: 'balance'}}
              >
                {app.name}
              </h1>
              <div
                aria-hidden="true"
                className="w-10 h-0.5 bg-[#D92B52] mx-auto md:mx-0 my-5"
              />
              <p className="text-xs sm:text-sm font-normal text-neutral-200 mb-7 tabular-nums">
                Version {app.version || '1.0.0'}
                {app.hasApk && app.apkSizeBytes > 0
                  ? ` · Android APK · ${formatBytes(app.apkSizeBytes)}`
                  : ' · Android Package'}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                {app.hasApk ? (
                  <a
                    href={`/api/apps/${encodeURIComponent(app.id)}/download`}
                    download
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white border border-[#D92B52] hover:bg-[#be2144] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download APK</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-widest border border-white/40 text-neutral-200">
                    APK Package Pending Upload
                  </span>
                )}

                <button
                  type="button"
                  onClick={onBackToAppStore}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-widest border border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>All Apps</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Light Gray Package Specifications Strip */}
      <section className="bg-[#F4F4F4] text-black py-12 border-b border-black/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D92B52] mb-1">
              Version
            </p>
            <p className="text-lg font-bold text-black tabular-nums">
              {app.version || '1.0.0'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D92B52] mb-1">
              Package Size
            </p>
            <p className="text-lg font-bold text-black tabular-nums">
              {app.hasApk ? formatBytes(app.apkSizeBytes) : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D92B52] mb-1">
              File Name
            </p>
            <p className="text-sm font-bold text-black truncate">
              {app.apkFileName || 'Not attached'}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D92B52] mb-1">
              Updated
            </p>
            <p className="text-lg font-bold text-black tabular-nums">
              {formatDate(app.updatedAt)}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: White Application Description */}
      <section className="bg-white text-black py-16 lg:py-20 border-b border-black/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wide text-black">
            About {app.name}
          </h2>
          <div aria-hidden="true" className="w-10 h-0.5 bg-[#D92B52] mt-4 mb-7" />
          <div className="text-sm sm:text-base font-normal text-neutral-700 leading-relaxed whitespace-pre-line">
            {app.description}
          </div>
        </div>
      </section>

      {/* SECTION 4: Dark Atmospheric Screenshots Showcase matching App Store */}
      <section className="relative py-20 lg:py-24 bg-neutral-950 text-white overflow-hidden">
        <img
          src="/src/assets/images/appstore_screens_backdrop_1795940507291.jpg"
          alt="Alpine mountain twilight backdrop for application screenshots"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-widest text-white">
              Screenshots
            </h2>
            <div
              aria-hidden="true"
              className="w-10 h-0.5 bg-white/80 mx-auto my-4"
            />
            <p className="text-xs sm:text-sm font-normal text-neutral-300">
              {screenshotCount > 0
                ? `Interface previews from ${app.name}`
                : `No screenshots uploaded for ${app.name} yet`}
            </p>
          </div>

          {screenshotCount > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start justify-items-center">
              {app.screenshots.map((shotUrl, idx) => (
                <button
                  key={shotUrl}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View screenshot ${idx + 1} of ${app.name}`}
                  className="group w-full max-w-[260px] rounded-[28px] bg-neutral-900 p-3 shadow-2xl border border-white/20 hover:border-[#D92B52] transition-colors cursor-pointer text-left"
                >
                  <div className="w-12 h-1 rounded-full bg-neutral-700 mx-auto mb-2.5" />
                  <div className="rounded-[18px] overflow-hidden bg-black aspect-[9/16]">
                    <img
                      src={shotUrl}
                      alt={`${app.name} screenshot ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal for Full Screenshot View */}
      {lightboxIndex !== null && app.screenshots[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${app.name} screenshot viewer`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close screenshot viewer"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {screenshotCount > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + screenshotCount) % screenshotCount,
                  );
                }}
                aria-label="Previous screenshot"
                className="absolute left-4 w-11 h-11 flex items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % screenshotCount);
                }}
                aria-label="Next screenshot"
                className="absolute right-4 w-11 h-11 flex items-center justify-center border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <img
            src={app.screenshots[lightboxIndex]}
            alt={`${app.name} screenshot ${lightboxIndex + 1}`}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain border border-white/20"
          />
        </div>
      )}
    </div>
  );
}

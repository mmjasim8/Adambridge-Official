import {useEffect, useState, type FormEvent} from 'react';
import {
  ArrowLeft,
  Check,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
} from 'lucide-react';
import {COMPANY_INFO, CORE_OFFERINGS_LIST} from '../data/companyData';
import type {JobPosting} from '../types/news';

interface CareerPageProps {
  onBackHome: () => void;
  onApplyJob: (jobId: string) => void;
}

export default function CareerPage({onBackHome, onApplyJob}: CareerPageProps) {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState('');

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const loadJobs = async () => {
    setJobsLoading(true);
    setJobsError('');
    try {
      const response = await fetch('/api/jobs');
      if (!response.ok) {
        throw new Error('Unable to load job openings.');
      }
      const data = (await response.json()) as {jobs?: JobPosting[]};
      const loadedJobs = Array.isArray(data.jobs) ? data.jobs : [];
      setJobs(loadedJobs);
    } catch {
      setJobsError('Could not load career openings right now. Please retry.');
    } finally {
      setJobsLoading(false);
    }
  };

  useEffect(() => {
    void loadJobs();
  }, []);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError('');

    if (
      !newsletterEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)
    ) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-white text-black min-h-screen border-b border-black/15">
      {/* Editorial Masthead Banner */}
      <section className="border-b border-black/15 bg-neutral-50 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="border-t border-b border-black/20 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-600 mb-3">
                {COMPANY_INFO.name} · Career Development Programs
              </p>
              <h1
                className="text-3xl sm:text-5xl font-bold text-black tracking-tight leading-tight"
                style={{textWrap: 'balance'}}
              >
                Careers & Development Programs
              </h1>
            </div>

            <div className="text-xs font-normal text-neutral-700 lg:text-right space-y-1">
              <div className="font-bold uppercase tracking-widest text-black">
                {COMPANY_INFO.location}
              </div>
              <div className="tabular-nums">CIN: {COMPANY_INFO.cin}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Newsletter-Style Two-Column Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column: Open Positions + Application Form */}
          <div className="lg:col-span-8 space-y-14">
            {/* Open Roles List */}
            <div>
              <div className="mb-8 pb-4 border-b border-black/20 flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold uppercase tracking-widest text-black">
                  Current Opportunities
                </h2>
                <span className="text-xs font-normal text-neutral-600 tabular-nums">
                  {jobs.length} Open {jobs.length === 1 ? 'Role' : 'Roles'}
                </span>
              </div>

              {jobsLoading ? (
                <div className="space-y-6">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="py-6 border-b border-black/15 animate-pulse space-y-3"
                    >
                      <div className="h-3 w-40 bg-black/10" />
                      <div className="h-6 w-2/3 bg-black/15" />
                      <div className="h-4 w-full bg-black/10" />
                    </div>
                  ))}
                </div>
              ) : jobsError ? (
                <div className="p-8 bg-neutral-50 border border-black/25 text-center space-y-4">
                  <p className="text-sm font-normal text-neutral-800">
                    {jobsError}
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadJobs()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : jobs.length === 0 ? (
                <div className="p-10 bg-neutral-50 border border-black/15 text-center space-y-2">
                  <h3 className="text-base font-bold text-black">
                    No Active Job Openings Right Now
                  </h3>
                  <p className="text-sm font-normal text-neutral-600">
                    New positions published from the Admin Panel will appear
                    here automatically.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-black/15 border-b border-black/15">
                  {jobs.map((job, idx) => (
                    <article key={job.id} className="py-8 first:pt-2">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-normal text-neutral-600 mb-2">
                            <span>{job.department}</span>
                            <span aria-hidden="true">·</span>
                            <span>{job.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{job.employmentType}</span>
                          </div>
                          <h3 className="text-xl font-bold text-black">
                            {String(idx + 1).padStart(2, '0')}. {job.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => onApplyJob(job.id)}
                          className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-black text-white rounded-[13px] hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                        >
                          Apply Now
                        </button>
                      </div>

                      <p className="text-sm font-normal text-neutral-700 leading-relaxed mb-4">
                        {job.description}
                      </p>

                      <div className="pt-3 border-t border-black/10">
                        <div className="text-xs font-bold uppercase tracking-widest text-neutral-600 mb-1.5">
                          Qualifications
                        </div>
                        <p className="text-xs sm:text-sm font-normal text-neutral-700 leading-relaxed">
                          {job.qualifications}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Editorial Sidebar: Newsletter Box + Core Offerings + Office Info */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Careers Newsletter Subscription */}
            <div className="bg-neutral-50 border border-black/20 p-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-black mb-2">
                Career Updates Newsletter
              </h2>
              <p className="text-xs font-normal text-neutral-600 leading-relaxed mb-5">
                Receive direct email alerts whenever new garments manufacturing,
                career development, or application team openings launch at
                Adambridge.
              </p>

              {newsletterSubscribed ? (
                <div className="p-4 border border-black/25 bg-white flex items-start gap-2.5 text-xs font-normal text-black">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Subscribed. You will receive updates on future openings at{' '}
                    {COMPANY_INFO.shortName}.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="space-y-3"
                >
                  {newsletterError && (
                    <div
                      role="alert"
                      className="text-xs font-bold text-black"
                    >
                      {newsletterError}
                    </div>
                  )}
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for career newsletter"
                    className="w-full px-3.5 py-2.5 bg-white border border-black/25 text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-widest bg-black text-white rounded-[13px] hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Core Divisions List */}
            <div className="bg-white border border-black/15 p-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-black mb-4 pb-3 border-b border-black/15">
                Core Divisions
              </h2>
              <ul className="space-y-3 text-sm font-normal text-neutral-700">
                {CORE_OFFERINGS_LIST.map((offering) => (
                  <li key={offering} className="leading-snug">
                    {offering}
                  </li>
                ))}
              </ul>
            </div>

            {/* Valanchery Recruitment Office Details */}
            <div className="bg-white border border-black/15 p-6 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-black pb-3 border-b border-black/15">
                Recruitment Desk
              </h2>
              <div className="flex items-start gap-2.5 text-xs font-normal text-neutral-700">
                <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.fullAddress}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-normal text-neutral-700">
                <Phone className="w-4 h-4 text-black shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-black transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-normal text-neutral-700">
                <Mail className="w-4 h-4 text-black shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-black transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

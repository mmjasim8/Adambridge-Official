import {useEffect, useState, type FormEvent} from 'react';
import {
  ArrowLeft,
  Briefcase,
  FileText,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Send,
  Upload,
  X,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {JobPosting} from '../types/news';

interface CareerApplyPageProps {
  initialJobId: string;
  onBackCareer: () => void;
}

const EXPERIENCE_LEVELS = [
  'Fresher / Trainee',
  '1–2 Years',
  '3–5 Years',
  '5+ Years',
];

export default function CareerApplyPage({
  initialJobId,
  onBackCareer,
}: CareerApplyPageProps) {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState('');

  const [selectedJobId, setSelectedJobId] = useState(initialJobId);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantCity, setApplicantCity] = useState('');
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [notes, setNotes] = useState('');
  const [cvFile, setCvFile] = useState<{
    fileName: string;
    sizeBytes: number;
    dataBase64: string;
  } | null>(null);
  const [cvError, setCvError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [submittedJobTitle, setSubmittedJobTitle] = useState('');
  const [redirectSeconds, setRedirectSeconds] = useState(4);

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
      if (loadedJobs.length > 0) {
        setSelectedJobId((prev) => {
          if (initialJobId && loadedJobs.some((j) => j.id === initialJobId)) {
            return initialJobId;
          }
          if (prev && loadedJobs.some((j) => j.id === prev)) {
            return prev;
          }
          return loadedJobs[0].id;
        });
      }
    } catch {
      setJobsError('Could not load open positions right now. Please retry.');
    } finally {
      setJobsLoading(false);
    }
  };

  useEffect(() => {
    void loadJobs();
  }, [initialJobId]);

  useEffect(() => {
    if (!submittedJobTitle) return;
    setRedirectSeconds(4);

    const intervalId = window.setInterval(() => {
      setRedirectSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      onBackCareer();
    }, 4000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [submittedJobTitle, onBackCareer]);

  const activeJob = jobs.find((j) => j.id === selectedJobId) ?? jobs[0] ?? null;

  const handleApplicationSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const nextErrors: {
      name?: string;
      phone?: string;
      email?: string;
    } = {};

    const trimmedName = applicantName.trim();
    if (!trimmedName) {
      nextErrors.name = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const normalizedPhone = applicantPhone.trim().replace(/[\s()-]/g, '');
    if (!normalizedPhone) {
      nextErrors.phone = 'Contact number is required.';
    } else if (normalizedPhone.startsWith('+91')) {
      if (!/^\+91\d{10}$/.test(normalizedPhone)) {
        nextErrors.phone =
          'Numbers starting with +91 must have 12 digits (excluding +).';
      }
    } else if (normalizedPhone.startsWith('+')) {
      nextErrors.phone =
        'Enter 12 digits starting with +91 (excluding +) or a 10-digit number.';
    } else if (!/^\d{10}$/.test(normalizedPhone)) {
      nextErrors.phone =
        'Contact number must be 10 digits, or 12 digits starting with +91.';
    }

    const trimmedEmail = applicantEmail.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!selectedJobId) {
      setFormError('Please select a job position.');
      return;
    }

    const combinedNotes = [
      applicantCity.trim() ? `Location: ${applicantCity.trim()}` : '',
      experienceLevel ? `Experience: ${experienceLevel}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          jobId: selectedJobId,
          applicantName: trimmedName,
          contactNumber: normalizedPhone,
          email: trimmedEmail,
          notes: combinedNotes,
          ...(cvFile
            ? {
                cvFile: {
                  fileName: cvFile.fileName,
                  dataBase64: cvFile.dataBase64,
                },
              }
            : {}),
        }),
      });

      const data = (await res.json()) as {
        submitted?: boolean;
        jobTitle?: string;
        error?: string;
      };
      if (!res.ok || !data.submitted) {
        setFormError(data.error ?? 'Could not submit application.');
        return;
      }

      setSubmittedJobTitle(
        data.jobTitle ?? activeJob?.title ?? 'Selected Position',
      );
      window.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      setFormError('Network error while submitting application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedJobTitle) {
    return (
      <section className="bg-white text-black min-h-[75vh] py-20 lg:py-28 border-b border-black/15 flex items-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6 w-full text-center">
          {/* Animated Green Checkmark Circle */}
          <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="adb-success-ripple absolute inset-0 rounded-full bg-emerald-500/30"
            />
            <div className="adb-success-circle relative w-24 h-24 rounded-full bg-emerald-600 flex items-center justify-center shadow-sm">
              <svg
                viewBox="0 0 52 52"
                className="w-12 h-12 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 27L22 35L38 18"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="adb-success-tick"
                />
              </svg>
            </div>
          </div>

          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">
            Application Submitted Successfully
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold text-black tracking-tight mb-4"
            style={{textWrap: 'balance'}}
          >
            Thank You for Applying!
          </h1>
          <p className="text-sm sm:text-base font-normal text-neutral-700 leading-relaxed mb-3">
            We have received your application for{' '}
            <span className="font-bold text-black">{submittedJobTitle}</span> at{' '}
            {COMPANY_INFO.name}.
          </p>
          <p className="text-sm sm:text-base font-bold text-black leading-relaxed mb-8">
            Our HR team will review your profile and contact you shortly.
          </p>

          <div className="border-t border-black/15 pt-6 space-y-4">
            <p className="text-xs font-normal text-neutral-600 tabular-nums">
              Redirecting to the Career page in {redirectSeconds}{' '}
              {redirectSeconds === 1 ? 'second' : 'seconds'}...
            </p>
            <button
              type="button"
              onClick={onBackCareer}
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white rounded-[13px] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Return to Career Page
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-white text-black min-h-screen border-b border-black/15">
      {/* Top Banner */}
      <section className="border-b border-black/15 bg-neutral-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackCareer}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black transition-colors mb-7 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Career Page</span>
          </button>

          <div className="border-t border-b border-black/20 py-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-600 mb-3">
                {COMPANY_INFO.name} · Job Application
              </p>
              <h1
                className="text-3xl sm:text-5xl font-bold text-black tracking-tight leading-tight"
                style={{textWrap: 'balance'}}
              >
                {activeJob ? `Apply: ${activeJob.title}` : 'Candidate Application'}
              </h1>
            </div>

            {activeJob && (
              <div className="text-xs font-normal text-neutral-700 lg:text-right space-y-1">
                <div className="font-bold uppercase tracking-widest text-black">
                  {activeJob.department}
                </div>
                <div>
                  {activeJob.location} · {activeJob.employmentType}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Application Form + Role Details */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Candidate Application Form */}
          <div className="lg:col-span-8 bg-neutral-50 border border-black/20 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="w-5 h-5 text-black shrink-0" />
              <h2 className="text-lg font-bold uppercase tracking-widest text-black">
                Candidate Details & Application Form
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-normal text-neutral-600 mb-7">
              Complete the fields below to submit your application directly to
              the {COMPANY_INFO.shortName} HR team.
            </p>

            {jobsLoading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-10 bg-black/10" />
                <div className="h-10 bg-black/10" />
                <div className="h-28 bg-black/10" />
              </div>
            ) : jobsError ? (
              <div className="p-8 bg-white border border-black/25 text-center space-y-4">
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
            ) : (
              <form
                onSubmit={handleApplicationSubmit}
                noValidate
                className="space-y-5"
              >
                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 border border-red-600 bg-red-50 text-xs font-bold text-red-600"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apply-full-name"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="apply-full-name"
                      type="text"
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      value={applicantName}
                      onChange={(e) => {
                        setApplicantName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({...prev, name: undefined}));
                        }
                      }}
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 bg-white border text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none ${
                        fieldErrors.name
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-black/25 focus:border-black'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-bold text-red-600"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="apply-phone"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Contact Number
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      required
                      aria-invalid={Boolean(fieldErrors.phone)}
                      value={applicantPhone}
                      onChange={(e) => {
                        setApplicantPhone(e.target.value);
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            phone: undefined,
                          }));
                        }
                      }}
                      placeholder="+91 0000000000"
                      className={`w-full px-4 py-3 bg-white border text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none ${
                        fieldErrors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-black/25 focus:border-black'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-bold text-red-600"
                      >
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      value={applicantEmail}
                      onChange={(e) => {
                        setApplicantEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            email: undefined,
                          }));
                        }
                      }}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 bg-white border text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none ${
                        fieldErrors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-black/25 focus:border-black'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-bold text-red-600"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="apply-role"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Position Applied For
                    </label>
                    <input
                      id="apply-role"
                      type="text"
                      readOnly
                      value={activeJob ? activeJob.title : 'No active openings'}
                      className="w-full px-4 py-3 bg-neutral-100 border border-black/20 text-sm font-bold text-black focus:outline-none cursor-default"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apply-city"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Current City / Town
                    </label>
                    <input
                      id="apply-city"
                      type="text"
                      value={applicantCity}
                      onChange={(e) => setApplicantCity(e.target.value)}
                      placeholder="e.g., Valanchery, Malappuram"
                      className="w-full px-4 py-3 bg-white border border-black/25 text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-experience"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                    >
                      Experience Level
                    </label>
                    <select
                      id="apply-experience"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-black/25 text-sm font-normal text-black focus:outline-none focus:border-black"
                    >
                      {EXPERIENCE_LEVELS.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-notes"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                  >
                    Qualifications, Skills & Portfolio / Resume Link
                  </label>
                  <textarea
                    id="apply-notes"
                    rows={5}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your qualifications, work background, or resume link..."
                    className="w-full px-4 py-3 bg-white border border-black/25 text-sm font-normal text-black placeholder:text-neutral-500 focus:outline-none focus:border-black resize-y"
                  />
                </div>

                {/* CV Upload Field below Description */}
                <div>
                  <label
                    htmlFor="apply-cv"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-700 mb-2"
                  >
                    Upload CV
                  </label>

                  {cvFile ? (
                    <div className="flex items-center justify-between gap-4 px-4 py-3 bg-white border border-black/25">
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-black shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-black truncate">
                            {cvFile.fileName}
                          </div>
                          <div className="text-xs font-normal text-neutral-600 tabular-nums">
                            {(cvFile.sizeBytes / 1024).toFixed(0)} KB
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setCvFile(null);
                          setCvError('');
                        }}
                        aria-label="Remove uploaded CV"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-black/25 text-black hover:bg-black hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="apply-cv"
                      className={`flex items-center justify-between gap-4 px-4 py-3.5 bg-white border border-dashed cursor-pointer transition-colors hover:border-black ${
                        cvError ? 'border-red-600' : 'border-black/30'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Upload className="w-4 h-4 text-black shrink-0" />
                        <span className="text-sm font-normal text-neutral-700 truncate">
                          Choose CV file (PDF, DOC, DOCX · Max 5 MB)
                        </span>
                      </div>
                      <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-black text-white rounded-[10px] shrink-0">
                        Browse
                      </span>
                      <input
                        id="apply-cv"
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0] ?? null;
                          setCvError('');
                          if (!file) {
                            setCvFile(null);
                            return;
                          }
                          const lower = file.name.toLowerCase();
                          if (
                            !lower.endsWith('.pdf') &&
                            !lower.endsWith('.doc') &&
                            !lower.endsWith('.docx')
                          ) {
                            setCvFile(null);
                            setCvError(
                              'Please upload your CV as a PDF, DOC, or DOCX file.',
                            );
                            e.target.value = '';
                            return;
                          }
                          if (file.size > 5 * 1024 * 1024) {
                            setCvFile(null);
                            setCvError('CV file size must be 5 MB or smaller.');
                            e.target.value = '';
                            return;
                          }
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              setCvFile({
                                fileName: file.name,
                                sizeBytes: file.size,
                                dataBase64: reader.result,
                              });
                            } else {
                              setCvError('Could not read the selected CV file.');
                            }
                          };
                          reader.onerror = () => {
                            setCvError('Could not read the selected CV file.');
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                    </label>
                  )}

                  {cvError && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-red-600"
                    >
                      {cvError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={onBackCareer}
                    className="px-5 py-3 text-xs font-bold uppercase tracking-widest border border-black/25 text-black bg-white hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || jobs.length === 0}
                    className="inline-flex items-center gap-2.5 px-7 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white rounded-[13px] hover:bg-neutral-800 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Selected Role Summary + HR Desk */}
          <aside className="lg:col-span-4 space-y-8">
            {activeJob && (
              <div className="bg-white border border-black/20 p-6 space-y-4">
                <div className="pb-3 border-b border-black/15">
                  <p className="text-xs font-normal uppercase tracking-widest text-neutral-600 mb-1">
                    Role Overview
                  </p>
                  <h2 className="text-base font-bold text-black">
                    {activeJob.title}
                  </h2>
                </div>

                <div className="text-xs font-normal text-neutral-600 space-y-1">
                  <div>Department: {activeJob.department}</div>
                  <div>Location: {activeJob.location}</div>
                  <div>Type: {activeJob.employmentType}</div>
                </div>

                <p className="text-xs sm:text-sm font-normal text-neutral-700 leading-relaxed">
                  {activeJob.description}
                </p>

                <div className="pt-3 border-t border-black/10">
                  <div className="text-xs font-bold uppercase tracking-widest text-neutral-600 mb-1">
                    Required Qualifications
                  </div>
                  <p className="text-xs font-normal text-neutral-700 leading-relaxed">
                    {activeJob.qualifications}
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white border border-black/15 p-6 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-black pb-3 border-b border-black/15">
                HR & Recruitment Desk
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

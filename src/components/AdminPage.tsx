import {useCallback, useEffect, useState, type FormEvent} from 'react';
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Eye,
  Check,
  ShieldCheck,
  Newspaper,
  Briefcase,
  Users,
  Phone,
  Mail,
  Download,
  Smartphone,
  Upload,
  X,
  Image as ImageIcon,
  FileArchive,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {
  AdminStatusResponse,
  AppEntry,
  ApplicationStatus,
  AppStatus,
  EmploymentType,
  JobApplication,
  JobPosting,
  JobStatus,
  NewsArticle,
  NewsCategory,
  NewsStatus,
} from '../types/news';

interface AdminPageProps {
  onBackHome: () => void;
  onOpenNews: () => void;
  onOpenCareer: () => void;
  onOpenAppStore: () => void;
}

type AdminSection = 'news' | 'career' | 'apps';
type CareerSubTab = 'jobs' | 'applications';

const NEWS_CATEGORIES: NewsCategory[] = ['Company', 'Brand', 'Product', 'Press'];
const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-Time',
  'Part-Time',
  'Contract',
];
const APP_STATUSES: ApplicationStatus[] = ['new', 'reviewed', 'shortlisted'];

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminPage({
  onBackHome,
  onOpenNews,
  onOpenCareer,
  onOpenAppStore,
}: AdminPageProps) {
  // Session token stored strictly in React memory
  const [token, setToken] = useState<string | null>(null);
  const [statusInfo, setStatusInfo] = useState<AdminStatusResponse | null>(
    null,
  );
  const [statusLoading, setStatusLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  // Setup / Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Two main Admin Headlines: News & Career
  const [activeSection, setActiveSection] = useState<AdminSection>('news');
  const [careerTab, setCareerTab] = useState<CareerSubTab>('jobs');

  // --- NEWS ADMIN STATE ---
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Company');
  const [publishedDate, setPublishedDate] = useState(todayIso);
  const [newsStatus, setNewsStatus] = useState<NewsStatus>('published');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsSuccess, setNewsSuccess] = useState('');
  const [savingNews, setSavingNews] = useState(false);
  const [confirmDeleteNewsId, setConfirmDeleteNewsId] = useState<string | null>(
    null,
  );

  // --- CAREER JOBS ADMIN STATE ---
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDepartment, setJobDepartment] = useState('');
  const [jobLocation, setJobLocation] = useState('Valanchery, Kerala');
  const [jobType, setJobType] = useState<EmploymentType>('Full-Time');
  const [jobDescription, setJobDescription] = useState('');
  const [jobQualifications, setJobQualifications] = useState('');
  const [jobStatus, setJobStatus] = useState<JobStatus>('published');
  const [jobError, setJobError] = useState('');
  const [jobSuccess, setJobSuccess] = useState('');
  const [savingJob, setSavingJob] = useState(false);
  const [confirmDeleteJobId, setConfirmDeleteJobId] = useState<string | null>(
    null,
  );

  // --- CAREER APPLICATIONS STATE ---
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [appsLoading, setAppsLoading] = useState(false);
  const [appFilterJob, setAppFilterJob] = useState<string>('ALL');
  const [confirmDeleteAppId, setConfirmDeleteAppId] = useState<string | null>(
    null,
  );

  // --- APPS (APK STORE) ADMIN STATE ---
  const [storeApps, setStoreApps] = useState<AppEntry[]>([]);
  const [storeAppsLoading, setStoreAppsLoading] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appName, setAppName] = useState('');
  const [appVersion, setAppVersion] = useState('1.0.0');
  const [appDescription, setAppDescription] = useState('');
  const [appStatus, setAppStatus] = useState<AppStatus>('published');
  const [existingIconUrl, setExistingIconUrl] = useState('');
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreviewUrl, setIconPreviewUrl] = useState('');
  const [existingScreenshots, setExistingScreenshots] = useState<string[]>([]);
  const [newScreenshotFiles, setNewScreenshotFiles] = useState<
    Array<{file: File; previewUrl: string}>
  >([]);
  const [existingApkName, setExistingApkName] = useState('');
  const [existingApkSize, setExistingApkSize] = useState(0);
  const [clearExistingApk, setClearExistingApk] = useState(false);
  const [apkFile, setApkFile] = useState<File | null>(null);
  const [appError, setAppError] = useState('');
  const [appSuccess, setAppSuccess] = useState('');
  const [savingApp, setSavingApp] = useState(false);
  const [confirmDeleteStoreAppId, setConfirmDeleteStoreAppId] = useState<
    string | null
  >(null);

  const loadStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) {
        const data = (await res.json()) as AdminStatusResponse;
        setStatusInfo(data);
      }
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setStatusLoading(false);
    }
  }, []);

  const loadAdminArticles = useCallback(async (authToken: string) => {
    setArticlesLoading(true);
    try {
      const res = await fetch('/api/admin/news', {
        headers: {Authorization: `Bearer ${authToken}`},
      });
      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {articles?: NewsArticle[]};
        setArticles(Array.isArray(data.articles) ? data.articles : []);
      }
    } catch {
      setNewsError('Failed to load articles from server.');
    } finally {
      setArticlesLoading(false);
    }
  }, []);

  const loadAdminJobs = useCallback(async (authToken: string) => {
    setJobsLoading(true);
    try {
      const res = await fetch('/api/admin/jobs', {
        headers: {Authorization: `Bearer ${authToken}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {jobs?: JobPosting[]};
        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      }
    } catch {
      setJobError('Failed to load job postings from server.');
    } finally {
      setJobsLoading(false);
    }
  }, []);

  const loadAdminApplications = useCallback(async (authToken: string) => {
    setAppsLoading(true);
    try {
      const res = await fetch('/api/admin/applications', {
        headers: {Authorization: `Bearer ${authToken}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {applications?: JobApplication[]};
        setApplications(
          Array.isArray(data.applications) ? data.applications : [],
        );
      }
    } catch {
      setJobError('Failed to load job applications.');
    } finally {
      setAppsLoading(false);
    }
  }, []);

  const loadAdminApps = useCallback(async (authToken: string) => {
    setStoreAppsLoading(true);
    try {
      const res = await fetch('/api/admin/apps', {
        headers: {Authorization: `Bearer ${authToken}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {apps?: AppEntry[]};
        setStoreApps(Array.isArray(data.apps) ? data.apps : []);
      }
    } catch {
      setAppError('Failed to load apps from server.');
    } finally {
      setStoreAppsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  useEffect(() => {
    if (token) {
      void loadAdminArticles(token);
      void loadAdminJobs(token);
      void loadAdminApplications(token);
      void loadAdminApps(token);
    }
  }, [
    token,
    loadAdminArticles,
    loadAdminJobs,
    loadAdminApplications,
    loadAdminApps,
  ]);

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (username.trim().length < 3) {
      setAuthError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 8) {
      setAuthError('Admin password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username: username.trim(), password}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'Setup failed.');
        await loadStatus();
        return;
      }
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setToken(data.token);
      await loadStatus();
    } catch {
      setAuthError('Network error while setting up admin access.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!username.trim() || !password) {
      setAuthError('Please enter both username and password.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username: username.trim(), password}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'Invalid username or password.');
        return;
      }
      setUsername('');
      setPassword('');
      setToken(data.token);
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  // --- NEWS HANDLERS ---
  const resetNewsEditor = () => {
    setEditingNewsId(null);
    setTitle('');
    setCategory('Company');
    setPublishedDate(todayIso());
    setNewsStatus('published');
    setSummary('');
    setContent('');
    setNewsError('');
  };

  const startEditNews = (article: NewsArticle) => {
    setEditingNewsId(article.id);
    setTitle(article.title);
    setCategory(article.category);
    setPublishedDate(article.publishedDate);
    setNewsStatus(article.status);
    setSummary(article.summary);
    setContent(article.content);
    setNewsError('');
    setNewsSuccess('');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setNewsError('');
    setNewsSuccess('');

    if (title.trim().length < 3) {
      setNewsError('Title must be at least 3 characters.');
      return;
    }
    if (summary.trim().length < 10) {
      setNewsError('Summary must be at least 10 characters.');
      return;
    }
    if (content.trim().length < 10) {
      setNewsError('Full article content must be at least 10 characters.');
      return;
    }

    setSavingNews(true);
    try {
      const endpoint = editingNewsId
        ? `/api/admin/news/${encodeURIComponent(editingNewsId)}`
        : '/api/admin/news';
      const method = editingNewsId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          category,
          publishedDate,
          status: newsStatus,
          summary: summary.trim(),
          content: content.trim(),
        }),
      });

      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }

      const data = (await res.json()) as {error?: string};
      if (!res.ok) {
        setNewsError(data.error ?? 'Failed to save news article.');
        return;
      }

      setNewsSuccess(
        editingNewsId
          ? 'News article updated successfully.'
          : 'New article published to the News desk.',
      );
      resetNewsEditor();
      await loadAdminArticles(token);
    } catch {
      setNewsError('Network error while saving article.');
    } finally {
      setSavingNews(false);
    }
  };

  const handleToggleNewsStatus = async (article: NewsArticle) => {
    if (!token) return;
    const nextStatus: NewsStatus =
      article.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(
        `/api/admin/news/${encodeURIComponent(article.id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: article.title,
            category: article.category,
            publishedDate: article.publishedDate,
            status: nextStatus,
            summary: article.summary,
            content: article.content,
          }),
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        await loadAdminArticles(token);
      }
    } catch {
      setNewsError('Failed to update article status.');
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${token}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setConfirmDeleteNewsId(null);
        if (editingNewsId === id) resetNewsEditor();
        await loadAdminArticles(token);
      }
    } catch {
      setNewsError('Failed to delete article.');
    }
  };

  // --- JOB POSTING HANDLERS ---
  const resetJobEditor = () => {
    setEditingJobId(null);
    setJobTitle('');
    setJobDepartment('');
    setJobLocation('Valanchery, Kerala');
    setJobType('Full-Time');
    setJobDescription('');
    setJobQualifications('');
    setJobStatus('published');
    setJobError('');
  };

  const startEditJob = (job: JobPosting) => {
    setEditingJobId(job.id);
    setJobTitle(job.title);
    setJobDepartment(job.department);
    setJobLocation(job.location);
    setJobType(job.employmentType);
    setJobDescription(job.description);
    setJobQualifications(job.qualifications);
    setJobStatus(job.status);
    setJobError('');
    setJobSuccess('');
    setCareerTab('jobs');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSaveJob = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setJobError('');
    setJobSuccess('');

    if (jobTitle.trim().length < 2) {
      setJobError('Job title is required.');
      return;
    }
    if (jobDepartment.trim().length < 2) {
      setJobError('Department is required.');
      return;
    }
    if (jobDescription.trim().length < 10) {
      setJobError('Job description must be at least 10 characters.');
      return;
    }
    if (jobQualifications.trim().length < 5) {
      setJobError('Qualifications must be at least 5 characters.');
      return;
    }

    setSavingJob(true);
    try {
      const endpoint = editingJobId
        ? `/api/admin/jobs/${encodeURIComponent(editingJobId)}`
        : '/api/admin/jobs';
      const method = editingJobId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: jobTitle.trim(),
          department: jobDepartment.trim(),
          location: jobLocation.trim(),
          employmentType: jobType,
          description: jobDescription.trim(),
          qualifications: jobQualifications.trim(),
          status: jobStatus,
        }),
      });

      if (res.status === 401) {
        setToken(null);
        return;
      }

      const data = (await res.json()) as {error?: string};
      if (!res.ok) {
        setJobError(data.error ?? 'Failed to save job posting.');
        return;
      }

      setJobSuccess(
        editingJobId
          ? 'Job posting updated successfully.'
          : 'New job opening published to the Career page.',
      );
      resetJobEditor();
      await loadAdminJobs(token);
    } catch {
      setJobError('Network error while saving job posting.');
    } finally {
      setSavingJob(false);
    }
  };

  const handleToggleJobStatus = async (job: JobPosting) => {
    if (!token) return;
    const nextStatus: JobStatus =
      job.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(
        `/api/admin/jobs/${encodeURIComponent(job.id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: job.title,
            department: job.department,
            location: job.location,
            employmentType: job.employmentType,
            description: job.description,
            qualifications: job.qualifications,
            status: nextStatus,
          }),
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        await loadAdminJobs(token);
      }
    } catch {
      setJobError('Failed to update job visibility.');
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/jobs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${token}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setConfirmDeleteJobId(null);
        if (editingJobId === id) resetJobEditor();
        await loadAdminJobs(token);
      }
    } catch {
      setJobError('Failed to delete job posting.');
    }
  };

  // --- APPLICATION HANDLERS ---
  const handleUpdateApplicationStatus = async (
    id: string,
    nextStatus: ApplicationStatus,
  ) => {
    if (!token) return;
    try {
      const res = await fetch(
        `/api/admin/applications/${encodeURIComponent(id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({status: nextStatus}),
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        await loadAdminApplications(token);
      }
    } catch {
      setJobError('Failed to update application status.');
    }
  };

  const handleDeleteApplication = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(
        `/api/admin/applications/${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: {Authorization: `Bearer ${token}`},
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setConfirmDeleteAppId(null);
        await loadAdminApplications(token);
      }
    } catch {
      setJobError('Failed to delete application.');
    }
  };

  const handleDownloadCv = async (appId: string, fileName: string) => {
    if (!token) return;
    try {
      const res = await fetch(
        `/api/admin/applications/${encodeURIComponent(appId)}/cv`,
        {
          headers: {Authorization: `Bearer ${token}`},
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (!res.ok) {
        setJobError('Could not download candidate CV.');
        return;
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setJobError('Could not download candidate CV.');
    }
  };

  // --- STORE APPS (APK) HANDLERS ---
  const resetAppEditor = () => {
    if (iconPreviewUrl) URL.revokeObjectURL(iconPreviewUrl);
    for (const item of newScreenshotFiles) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setEditingAppId(null);
    setAppName('');
    setAppVersion('1.0.0');
    setAppDescription('');
    setAppStatus('published');
    setExistingIconUrl('');
    setIconFile(null);
    setIconPreviewUrl('');
    setExistingScreenshots([]);
    setNewScreenshotFiles([]);
    setExistingApkName('');
    setExistingApkSize(0);
    setClearExistingApk(false);
    setApkFile(null);
    setAppError('');
  };

  const startEditApp = (appItem: AppEntry) => {
    if (iconPreviewUrl) URL.revokeObjectURL(iconPreviewUrl);
    for (const item of newScreenshotFiles) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setEditingAppId(appItem.id);
    setAppName(appItem.name);
    setAppVersion(appItem.version || '1.0.0');
    setAppDescription(appItem.description);
    setAppStatus(appItem.status);
    setExistingIconUrl(appItem.iconUrl);
    setIconFile(null);
    setIconPreviewUrl('');
    setExistingScreenshots(appItem.screenshots);
    setNewScreenshotFiles([]);
    setExistingApkName(appItem.hasApk ? appItem.apkFileName : '');
    setExistingApkSize(appItem.hasApk ? appItem.apkSizeBytes : 0);
    setClearExistingApk(false);
    setApkFile(null);
    setAppError('');
    setAppSuccess('');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const uploadBinaryAsset = async (
    authToken: string,
    kind: 'icon' | 'screenshot' | 'apk',
    file: File,
  ): Promise<{storedName: string; originalName: string}> => {
    const res = await fetch('/api/admin/apps/upload', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/octet-stream',
        'x-upload-kind': kind,
        'x-file-name': encodeURIComponent(file.name),
      },
      body: file,
    });
    const data = (await res.json()) as {
      storedName?: string;
      originalName?: string;
      error?: string;
    };
    if (!res.ok || !data.storedName) {
      throw new Error(data.error ?? `Failed to upload ${file.name}`);
    }
    return {
      storedName: data.storedName,
      originalName: data.originalName ?? file.name,
    };
  };

  const handleSaveApp = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setAppError('');
    setAppSuccess('');

    if (appName.trim().length < 2) {
      setAppError('App name must be at least 2 characters.');
      return;
    }
    if (appDescription.trim().length < 10) {
      setAppError('Description must be at least 10 characters.');
      return;
    }

    setSavingApp(true);
    try {
      let iconStoredName = existingIconUrl;
      if (iconFile) {
        const uploadedIcon = await uploadBinaryAsset(token, 'icon', iconFile);
        iconStoredName = uploadedIcon.storedName;
      }

      const uploadedScreenshotNames: string[] = [];
      for (const item of newScreenshotFiles) {
        const uploadedShot = await uploadBinaryAsset(
          token,
          'screenshot',
          item.file,
        );
        uploadedScreenshotNames.push(uploadedShot.storedName);
      }

      const screenshotStoredNames = [
        ...existingScreenshots,
        ...uploadedScreenshotNames,
      ];
      if (screenshotStoredNames.length > 8) {
        setAppError('Maximum 8 screenshots are allowed per app.');
        setSavingApp(false);
        return;
      }

      const payload: Record<string, unknown> = {
        name: appName.trim(),
        version: appVersion.trim() || '1.0.0',
        description: appDescription.trim(),
        status: appStatus,
        iconStoredName,
        screenshotStoredNames,
      };

      if (apkFile) {
        const uploadedApk = await uploadBinaryAsset(token, 'apk', apkFile);
        payload.apkStoredName = uploadedApk.storedName;
        payload.apkFileName = uploadedApk.originalName;
      } else if (clearExistingApk) {
        payload.apkStoredName = '';
        payload.apkFileName = '';
      }

      const endpoint = editingAppId
        ? `/api/admin/apps/${encodeURIComponent(editingAppId)}`
        : '/api/admin/apps';
      const method = editingAppId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }

      const data = (await res.json()) as {error?: string};
      if (!res.ok) {
        setAppError(data.error ?? 'Failed to save app entry.');
        return;
      }

      setAppSuccess(
        editingAppId
          ? 'Application updated successfully.'
          : 'Application published to the App Store.',
      );
      resetAppEditor();
      await loadAdminApps(token);
    } catch (err) {
      setAppError(
        err instanceof Error
          ? err.message
          : 'Network error while uploading app assets.',
      );
    } finally {
      setSavingApp(false);
    }
  };

  const handleToggleAppStatus = async (appItem: AppEntry) => {
    if (!token) return;
    const nextStatus: AppStatus =
      appItem.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(
        `/api/admin/apps/${encodeURIComponent(appItem.id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: appItem.name,
            version: appItem.version,
            description: appItem.description,
            status: nextStatus,
          }),
        },
      );
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        await loadAdminApps(token);
      }
    } catch {
      setAppError('Failed to update app visibility.');
    }
  };

  const handleDeleteApp = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/apps/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${token}`},
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setConfirmDeleteStoreAppId(null);
        if (editingAppId === id) resetAppEditor();
        await loadAdminApps(token);
      }
    } catch {
      setAppError('Failed to delete application.');
    }
  };

  const uniqueAppliedJobs = Array.from(
    new Set(applications.map((app) => app.jobTitle)),
  );
  const filteredApplications =
    appFilterJob === 'ALL'
      ? applications
      : applications.filter((app) => app.jobTitle === appFilterJob);

  return (
    <section className="py-14 lg:py-20 bg-black min-h-[75vh] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <button
              type="button"
              onClick={onOpenNews}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View News Page</span>
            </button>

            <button
              type="button"
              onClick={onOpenCareer}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View Career Page</span>
            </button>

            <button
              type="button"
              onClick={onOpenAppStore}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View App Store</span>
            </button>
          </div>

          {token && (
            <button
              type="button"
              onClick={() => {
                setToken(null);
                resetNewsEditor();
                resetJobEditor();
                resetAppEditor();
                setNewsSuccess('');
                setJobSuccess('');
                setAppSuccess('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {/* Unauthenticated State */}
        {!token && (
          <div className="max-w-md mx-auto bg-neutral-950 border border-white/25 p-7 sm:p-9 my-8">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-white shrink-0" />
              <div>
                <p className="text-xs font-normal uppercase tracking-widest text-neutral-400">
                  {COMPANY_INFO.shortName}
                </p>
                <h1 className="text-xl font-bold text-white">
                  {statusInfo && !statusInfo.configured
                    ? 'Set Up Admin Panel'
                    : 'Admin Panel Sign In'}
                </h1>
              </div>
            </div>

            {statusLoading ? (
              <p className="text-sm font-normal text-neutral-400 py-4">
                Checking admin configuration...
              </p>
            ) : statusInfo && !statusInfo.configured ? (
              <form
                onSubmit={handleSetupSubmit}
                noValidate
                className="space-y-4"
              >
                <p className="text-sm font-normal text-neutral-300 leading-relaxed">
                  Create your administrator password to manage Adambridge News
                  and Career postings.
                </p>

                {authError && (
                  <div
                    role="alert"
                    className="p-3 border border-white/50 bg-black text-xs font-bold text-white"
                  >
                    {authError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="admin-setup-username"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                  >
                    Admin Username
                  </label>
                  <input
                    id="admin-setup-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-setup-password"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                  >
                    New Admin Password
                  </label>
                  <input
                    id="admin-setup-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-setup-confirm"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="admin-setup-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 px-5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {authSubmitting ? 'Setting Up...' : 'Claim Admin Access'}
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleLoginSubmit}
                noValidate
                className="space-y-4"
              >
                <p className="text-sm font-normal text-neutral-300 leading-relaxed">
                  Sign in with your administrator username and password to
                  manage News updates, Career postings, and App Store packages.
                </p>

                {authError && (
                  <div
                    role="alert"
                    className="p-3 border border-white/50 bg-black text-xs font-bold text-white"
                  >
                    {authError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="admin-login-username"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                  >
                    Username
                  </label>
                  <input
                    id="admin-login-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-login-password"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="admin-login-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 px-5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {authSubmitting ? 'Signing In...' : 'Sign In to Admin Panel'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Authenticated Admin Workspace with Two Primary Headlines: NEWS & CAREER */}
        {token && (
          <div>
            <div className="mb-8">
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-400 mb-2">
                {COMPANY_INFO.name} · Administration
              </p>
              <h1 className="text-3xl font-bold text-white mb-6">
                Admin Control Panel
              </h1>

              {/* Primary Three-Section Switcher: News, Career & Apps */}
              <div
                className="grid grid-cols-3 max-w-xl border border-white/25"
                role="tablist"
                aria-label="Admin sections"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'news'}
                  onClick={() => setActiveSection('news')}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer border-r border-white/25 ${
                    activeSection === 'news'
                      ? 'bg-white text-black'
                      : 'bg-neutral-950 text-neutral-300 hover:text-white'
                  }`}
                >
                  <Newspaper className="w-4 h-4 shrink-0" />
                  <span>News ({articles.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'career'}
                  onClick={() => setActiveSection('career')}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer border-r border-white/25 ${
                    activeSection === 'career'
                      ? 'bg-white text-black'
                      : 'bg-neutral-950 text-neutral-300 hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>Career ({jobs.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'apps'}
                  onClick={() => setActiveSection('apps')}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                    activeSection === 'apps'
                      ? 'bg-white text-black'
                      : 'bg-neutral-950 text-neutral-300 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span>Apps ({storeApps.length})</span>
                </button>
              </div>
            </div>

            {/* ================= NEWS ADMIN SECTION ================= */}
            {activeSection === 'news' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Create / Edit News Form */}
                <div className="lg:col-span-5 bg-neutral-950 border border-white/20 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-white/15">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                      {editingNewsId
                        ? 'Edit News Article'
                        : 'Publish New Update'}
                    </h2>
                    {editingNewsId && (
                      <button
                        type="button"
                        onClick={resetNewsEditor}
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer"
                      >
                        New Article
                      </button>
                    )}
                  </div>

                  {newsError && (
                    <div
                      role="alert"
                      className="mb-4 p-3 border border-white/50 bg-black text-xs font-bold text-white"
                    >
                      {newsError}
                    </div>
                  )}

                  {newsSuccess && (
                    <div className="mb-4 p-3 border border-white/40 bg-black flex items-center gap-2 text-xs font-bold text-white">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>{newsSuccess}</span>
                    </div>
                  )}

                  <form
                    onSubmit={handleSaveArticle}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="news-title"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Headline
                      </label>
                      <input
                        id="news-title"
                        type="text"
                        maxLength={160}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter news headline"
                        className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="news-category"
                          className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                        >
                          Category
                        </label>
                        <select
                          id="news-category"
                          value={category}
                          onChange={(e) =>
                            setCategory(e.target.value as NewsCategory)
                          }
                          className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white focus:outline-none focus:border-white"
                        >
                          {NEWS_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="news-date"
                          className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                        >
                          Date
                        </label>
                        <input
                          id="news-date"
                          type="date"
                          value={publishedDate}
                          onChange={(e) => setPublishedDate(e.target.value)}
                          className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white tabular-nums focus:outline-none focus:border-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="news-status"
                          className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                        >
                          Visibility
                        </label>
                        <select
                          id="news-status"
                          value={newsStatus}
                          onChange={(e) =>
                            setNewsStatus(e.target.value as NewsStatus)
                          }
                          className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white focus:outline-none focus:border-white"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="news-summary"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Short Summary
                      </label>
                      <textarea
                        id="news-summary"
                        rows={2}
                        maxLength={400}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Brief 1-2 sentence overview shown on the News grid..."
                        className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white resize-y"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="news-content"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Full Article Body
                      </label>
                      <textarea
                        id="news-content"
                        rows={6}
                        maxLength={8000}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write the full corporate announcement or news update..."
                        className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white resize-y"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      {editingNewsId && (
                        <button
                          type="button"
                          onClick={resetNewsEditor}
                          className="px-4 py-2.5 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={savingNews}
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                        <span>
                          {savingNews
                            ? 'Saving...'
                            : editingNewsId
                              ? 'Save Changes'
                              : 'Publish Update'}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* News Articles List */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                      All News Articles ({articles.length})
                    </h2>
                  </div>

                  {articlesLoading ? (
                    <p className="text-sm font-normal text-neutral-400 py-6">
                      Loading articles...
                    </p>
                  ) : articles.length === 0 ? (
                    <div className="p-8 bg-neutral-950 border border-white/15 text-center">
                      <p className="text-sm font-normal text-neutral-400">
                        No news articles yet. Use the form to create your first
                        update.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {articles.map((article) => (
                        <div
                          key={article.id}
                          className="p-5 bg-neutral-950 border border-white/15 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-normal text-neutral-400">
                              <span>{article.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {article.publishedDate}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  article.status === 'published'
                                    ? 'text-white font-bold'
                                    : 'text-neutral-400'
                                }
                              >
                                {article.status === 'published'
                                  ? 'Published'
                                  : 'Draft'}
                              </span>
                            </div>

                            <h3 className="text-base font-bold text-white leading-snug">
                              {article.title}
                            </h3>

                            <p className="text-xs font-normal text-neutral-300 line-clamp-2">
                              {article.summary}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => void handleToggleNewsStatus(article)}
                              className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {article.status === 'published'
                                ? 'Unpublish'
                                : 'Publish'}
                            </button>

                            <button
                              type="button"
                              onClick={() => startEditNews(article)}
                              aria-label={`Edit ${article.title}`}
                              className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            {confirmDeleteNewsId === article.id ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleDeleteArticle(article.id)
                                  }
                                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-neutral-200 cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteNewsId(null)}
                                  className="px-2.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-neutral-300 hover:text-white cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteNewsId(article.id)}
                                aria-label={`Delete ${article.title}`}
                                className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================= CAREER ADMIN SECTION ================= */}
            {activeSection === 'career' && (
              <div>
                {/* Career Sub-Navigation: Job Postings vs Received Applications */}
                <div className="flex flex-wrap items-center gap-3 pb-6 mb-8 border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setCareerTab('jobs')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-colors cursor-pointer ${
                      careerTab === 'jobs'
                        ? 'bg-white text-black border-white'
                        : 'bg-black text-neutral-300 border-white/25 hover:border-white hover:text-white'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" />
                    <span>Post & Manage Jobs ({jobs.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCareerTab('applications')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-colors cursor-pointer ${
                      careerTab === 'applications'
                        ? 'bg-white text-black border-white'
                        : 'bg-black text-neutral-300 border-white/25 hover:border-white hover:text-white'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    <span>Received Applications ({applications.length})</span>
                  </button>
                </div>

                {/* TAB 1: POST & MANAGE JOBS */}
                {careerTab === 'jobs' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Post / Edit Job Form */}
                    <div className="lg:col-span-5 bg-neutral-950 border border-white/20 p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-white/15">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                          {editingJobId
                            ? 'Edit Job Opening'
                            : 'Post New Job Opening'}
                        </h2>
                        {editingJobId && (
                          <button
                            type="button"
                            onClick={resetJobEditor}
                            className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer"
                          >
                            New Job
                          </button>
                        )}
                      </div>

                      {jobError && (
                        <div
                          role="alert"
                          className="mb-4 p-3 border border-white/50 bg-black text-xs font-bold text-white"
                        >
                          {jobError}
                        </div>
                      )}

                      {jobSuccess && (
                        <div className="mb-4 p-3 border border-white/40 bg-black flex items-center gap-2 text-xs font-bold text-white">
                          <Check className="w-4 h-4 shrink-0" />
                          <span>{jobSuccess}</span>
                        </div>
                      )}

                      <form
                        onSubmit={handleSaveJob}
                        noValidate
                        className="space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="job-title"
                            className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                          >
                            Job Title
                          </label>
                          <input
                            id="job-title"
                            type="text"
                            maxLength={140}
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.target.value)}
                            placeholder="e.g. Garment Production Supervisor"
                            className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="job-department"
                              className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                            >
                              Department
                            </label>
                            <input
                              id="job-department"
                              type="text"
                              maxLength={80}
                              value={jobDepartment}
                              onChange={(e) => setJobDepartment(e.target.value)}
                              placeholder="e.g. Garments Manufacturing"
                              className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="job-location"
                              className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                            >
                              Location
                            </label>
                            <input
                              id="job-location"
                              type="text"
                              maxLength={120}
                              value={jobLocation}
                              onChange={(e) => setJobLocation(e.target.value)}
                              placeholder="Valanchery, Kerala"
                              className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="job-type"
                              className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                            >
                              Employment Type
                            </label>
                            <select
                              id="job-type"
                              value={jobType}
                              onChange={(e) =>
                                setJobType(e.target.value as EmploymentType)
                              }
                              className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white focus:outline-none focus:border-white"
                            >
                              {EMPLOYMENT_TYPES.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="job-status"
                              className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                            >
                              Visibility
                            </label>
                            <select
                              id="job-status"
                              value={jobStatus}
                              onChange={(e) =>
                                setJobStatus(e.target.value as JobStatus)
                              }
                              className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white focus:outline-none focus:border-white"
                            >
                              <option value="published">Published</option>
                              <option value="draft">Draft</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="job-description"
                            className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                          >
                            Job Description
                          </label>
                          <textarea
                            id="job-description"
                            rows={4}
                            maxLength={4000}
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Describe daily responsibilities and key deliverables..."
                            className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white resize-y"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="job-qualifications"
                            className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                          >
                            Qualifications
                          </label>
                          <textarea
                            id="job-qualifications"
                            rows={3}
                            maxLength={2000}
                            value={jobQualifications}
                            onChange={(e) =>
                              setJobQualifications(e.target.value)
                            }
                            placeholder="Required education, experience, and skills..."
                            className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white resize-y"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                          {editingJobId && (
                            <button
                              type="button"
                              onClick={resetJobEditor}
                              className="px-4 py-2.5 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            type="submit"
                            disabled={savingJob}
                            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Plus className="w-4 h-4" />
                            <span>
                              {savingJob
                                ? 'Saving...'
                                : editingJobId
                                  ? 'Save Job'
                                  : 'Publish Job'}
                            </span>
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Right: Published & Draft Job Openings List */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                          All Job Openings ({jobs.length})
                        </h2>
                      </div>

                      {jobsLoading ? (
                        <p className="text-sm font-normal text-neutral-400 py-6">
                          Loading job openings...
                        </p>
                      ) : jobs.length === 0 ? (
                        <div className="p-8 bg-neutral-950 border border-white/15 text-center">
                          <p className="text-sm font-normal text-neutral-400">
                            No job openings posted yet. Use the form to publish
                            a new opening.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {jobs.map((job) => (
                            <div
                              key={job.id}
                              className="p-5 bg-neutral-950 border border-white/15 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                            >
                              <div className="space-y-1.5 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-normal text-neutral-400">
                                  <span>{job.department}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{job.location}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{job.employmentType}</span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      job.status === 'published'
                                        ? 'text-white font-bold'
                                        : 'text-neutral-400'
                                    }
                                  >
                                    {job.status === 'published'
                                      ? 'Published'
                                      : 'Draft'}
                                  </span>
                                </div>

                                <h3 className="text-base font-bold text-white leading-snug">
                                  {job.title}
                                </h3>

                                <p className="text-xs font-normal text-neutral-300 line-clamp-2">
                                  {job.description}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => void handleToggleJobStatus(job)}
                                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {job.status === 'published'
                                    ? 'Unpublish'
                                    : 'Publish'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => startEditJob(job)}
                                  aria-label={`Edit ${job.title}`}
                                  className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>

                                {confirmDeleteJobId === job.id ? (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void handleDeleteJob(job.id)
                                      }
                                      className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-neutral-200 cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setConfirmDeleteJobId(null)
                                      }
                                      className="px-2.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-neutral-300 hover:text-white cursor-pointer"
                                    >
                                      No
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDeleteJobId(job.id)
                                    }
                                    aria-label={`Delete ${job.title}`}
                                    className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 2: RECEIVED CANDIDATE APPLICATIONS */}
                {careerTab === 'applications' && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/15">
                      <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                        Candidate Applications ({filteredApplications.length})
                      </h2>

                      {uniqueAppliedJobs.length > 0 && (
                        <div className="flex items-center gap-3">
                          <label
                            htmlFor="filter-applied-job"
                            className="text-xs font-bold uppercase tracking-widest text-neutral-400"
                          >
                            Filter by Job:
                          </label>
                          <select
                            id="filter-applied-job"
                            value={appFilterJob}
                            onChange={(e) => setAppFilterJob(e.target.value)}
                            className="px-3 py-2 bg-neutral-950 border border-white/25 text-xs font-bold text-white focus:outline-none focus:border-white"
                          >
                            <option value="ALL">All Jobs</option>
                            {uniqueAppliedJobs.map((jt) => (
                              <option key={jt} value={jt}>
                                {jt}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    {appsLoading ? (
                      <p className="text-sm font-normal text-neutral-400 py-6">
                        Loading applications...
                      </p>
                    ) : filteredApplications.length === 0 ? (
                      <div className="p-10 bg-neutral-950 border border-white/15 text-center">
                        <p className="text-sm font-normal text-neutral-400">
                          No candidate applications received yet. When visitors
                          apply on the Career page, their name, contact number,
                          email ID, and applied job will appear here.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredApplications.map((app) => (
                          <div
                            key={app.id}
                            className="p-6 bg-neutral-950 border border-white/15 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
                          >
                            <div className="space-y-2.5 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-normal text-neutral-400">
                                <span className="text-white font-bold">
                                  Applied for: {app.jobTitle}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {formatDateTime(app.submittedAt)}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="uppercase font-bold text-neutral-300">
                                  {app.status}
                                </span>
                              </div>

                              <h3 className="text-lg font-bold text-white">
                                {app.applicantName}
                              </h3>

                              <div className="flex flex-wrap items-center gap-6 text-sm font-normal text-neutral-200">
                                <a
                                  href={`tel:${app.contactNumber}`}
                                  className="inline-flex items-center gap-2 hover:text-white hover:underline tabular-nums"
                                >
                                  <Phone className="w-4 h-4 text-neutral-400" />
                                  <span>{app.contactNumber}</span>
                                </a>

                                <a
                                  href={`mailto:${app.email}`}
                                  className="inline-flex items-center gap-2 hover:text-white hover:underline"
                                >
                                  <Mail className="w-4 h-4 text-neutral-400" />
                                  <span>{app.email}</span>
                                </a>
                              </div>

                              {app.notes && (
                                <p className="text-xs font-normal text-neutral-300 leading-relaxed pt-2 border-t border-white/10">
                                  {app.notes}
                                </p>
                              )}

                              {app.cvFileName && (
                                <div className="pt-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDownloadCv(
                                        app.id,
                                        app.cvFileName ?? 'candidate_cv.pdf',
                                      )
                                    }
                                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    <span>CV: {app.cvFileName}</span>
                                  </button>
                                </div>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <select
                                aria-label={`Status for ${app.applicantName}`}
                                value={app.status}
                                onChange={(e) =>
                                  void handleUpdateApplicationStatus(
                                    app.id,
                                    e.target.value as ApplicationStatus,
                                  )
                                }
                                className="px-3 py-2 bg-black border border-white/25 text-xs font-bold uppercase tracking-wider text-white focus:outline-none focus:border-white"
                              >
                                {APP_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>

                              {confirmDeleteAppId === app.id ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDeleteApplication(app.id)
                                    }
                                    className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-neutral-200 cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteAppId(null)}
                                    className="px-2.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-neutral-300 hover:text-white cursor-pointer"
                                  >
                                    No
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAppId(app.id)}
                                  aria-label={`Delete application from ${app.applicantName}`}
                                  className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ================= APPS (APK STORE) ADMIN SECTION ================= */}
            {activeSection === 'apps' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Upload / Edit App Form */}
                <div className="lg:col-span-5 bg-neutral-950 border border-white/20 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-white/15">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                      {editingAppId ? 'Edit App Package' : 'Upload New App'}
                    </h2>
                    {editingAppId && (
                      <button
                        type="button"
                        onClick={resetAppEditor}
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer"
                      >
                        New App
                      </button>
                    )}
                  </div>

                  {appError && (
                    <div
                      role="alert"
                      className="mb-4 p-3 border border-red-500/70 bg-black text-xs font-bold text-red-400"
                    >
                      {appError}
                    </div>
                  )}

                  {appSuccess && (
                    <div className="mb-4 p-3 border border-white/40 bg-black flex items-center gap-2 text-xs font-bold text-white">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>{appSuccess}</span>
                    </div>
                  )}

                  <form
                    onSubmit={handleSaveApp}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="app-name"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        App Name
                      </label>
                      <input
                        id="app-name"
                        type="text"
                        maxLength={120}
                        value={appName}
                        onChange={(e) => setAppName(e.target.value)}
                        placeholder="e.g. ADB FloorTrack"
                        className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="app-version"
                          className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                        >
                          Version
                        </label>
                        <input
                          id="app-version"
                          type="text"
                          maxLength={40}
                          value={appVersion}
                          onChange={(e) => setAppVersion(e.target.value)}
                          placeholder="1.0.0"
                          className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white tabular-nums placeholder:text-neutral-500 focus:outline-none focus:border-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="app-status"
                          className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                        >
                          Visibility
                        </label>
                        <select
                          id="app-status"
                          value={appStatus}
                          onChange={(e) =>
                            setAppStatus(e.target.value as AppStatus)
                          }
                          className="w-full px-3 py-2.5 bg-black border border-white/25 text-sm font-normal text-white focus:outline-none focus:border-white"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>
                    </div>

                    {/* App Icon Upload */}
                    <div>
                      <label
                        htmlFor="app-icon-upload"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        App Icon (PNG / JPG / WEBP)
                      </label>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full border border-white/25 bg-black flex items-center justify-center overflow-hidden shrink-0">
                          {iconPreviewUrl || existingIconUrl ? (
                            <img
                              src={iconPreviewUrl || existingIconUrl}
                              alt="App icon preview"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Smartphone className="w-5 h-5 text-neutral-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor="app-icon-upload"
                            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {iconFile || existingIconUrl
                                ? 'Change Icon'
                                : 'Upload Icon'}
                            </span>
                          </label>
                          <input
                            id="app-icon-upload"
                            type="file"
                            accept=".png,.jpg,.jpeg,.webp"
                            onChange={(e) => {
                              const picked = e.target.files?.[0] ?? null;
                              if (iconPreviewUrl) {
                                URL.revokeObjectURL(iconPreviewUrl);
                              }
                              setIconFile(picked);
                              setIconPreviewUrl(
                                picked ? URL.createObjectURL(picked) : '',
                              );
                            }}
                            className="hidden"
                          />
                          {(iconFile || existingIconUrl) && (
                            <button
                              type="button"
                              onClick={() => {
                                if (iconPreviewUrl) {
                                  URL.revokeObjectURL(iconPreviewUrl);
                                }
                                setIconFile(null);
                                setIconPreviewUrl('');
                                setExistingIconUrl('');
                              }}
                              className="ml-3 text-xs font-bold text-neutral-400 hover:text-white cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label
                        htmlFor="app-description"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Description
                      </label>
                      <textarea
                        id="app-description"
                        rows={4}
                        maxLength={8000}
                        value={appDescription}
                        onChange={(e) => setAppDescription(e.target.value)}
                        placeholder="Describe features, compatible devices, and release notes..."
                        className="w-full px-3.5 py-2.5 bg-black border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white resize-y"
                      />
                    </div>

                    {/* Screenshots Upload */}
                    <div>
                      <label
                        htmlFor="app-screenshots-upload"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Screenshots (Up to 8 Images)
                      </label>
                      <label
                        htmlFor="app-screenshots-upload"
                        className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-white/30 bg-black text-xs font-bold uppercase tracking-wider text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" />
                        <span>Add Screenshots (PNG / JPG / WEBP)</span>
                      </label>
                      <input
                        id="app-screenshots-upload"
                        type="file"
                        multiple
                        accept=".png,.jpg,.jpeg,.webp"
                        onChange={(e) => {
                          const files = Array.from(e.target.files ?? []);
                          if (files.length === 0) return;
                          const maxNew = Math.max(
                            0,
                            8 -
                              existingScreenshots.length -
                              newScreenshotFiles.length,
                          );
                          const accepted = files.slice(0, maxNew).map((f) => ({
                            file: f,
                            previewUrl: URL.createObjectURL(f),
                          }));
                          setNewScreenshotFiles((prev) => [
                            ...prev,
                            ...accepted,
                          ]);
                          e.target.value = '';
                        }}
                        className="hidden"
                      />

                      {(existingScreenshots.length > 0 ||
                        newScreenshotFiles.length > 0) && (
                        <div className="grid grid-cols-4 gap-2 mt-3">
                          {existingScreenshots.map((url) => (
                            <div
                              key={url}
                              className="relative aspect-[9/16] border border-white/20 bg-black overflow-hidden"
                            >
                              <img
                                src={url}
                                alt="Existing screenshot"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                aria-label="Remove screenshot"
                                onClick={() =>
                                  setExistingScreenshots((prev) =>
                                    prev.filter((u) => u !== url),
                                  )
                                }
                                className="absolute top-1 right-1 w-5 h-5 bg-black/80 text-white flex items-center justify-center hover:bg-white hover:text-black cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                          {newScreenshotFiles.map((item, idx) => (
                            <div
                              key={item.previewUrl}
                              className="relative aspect-[9/16] border border-white/20 bg-black overflow-hidden"
                            >
                              <img
                                src={item.previewUrl}
                                alt={`New screenshot ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                aria-label="Remove new screenshot"
                                onClick={() => {
                                  URL.revokeObjectURL(item.previewUrl);
                                  setNewScreenshotFiles((prev) =>
                                    prev.filter(
                                      (entry) =>
                                        entry.previewUrl !== item.previewUrl,
                                    ),
                                  );
                                }}
                                className="absolute top-1 right-1 w-5 h-5 bg-black/80 text-white flex items-center justify-center hover:bg-white hover:text-black cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* APK Upload */}
                    <div>
                      <label
                        htmlFor="app-apk-upload"
                        className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-1.5"
                      >
                        Upload APK File (.apk, Max 100 MB)
                      </label>
                      <label
                        htmlFor="app-apk-upload"
                        className="flex items-center justify-between gap-3 px-4 py-3 border border-white/25 bg-black text-xs text-neutral-200 hover:border-white transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider truncate">
                          <FileArchive className="w-4 h-4 shrink-0" />
                          <span className="truncate">
                            {apkFile
                              ? apkFile.name
                              : !clearExistingApk && existingApkName
                                ? existingApkName
                                : 'Choose .apk Package'}
                          </span>
                        </span>
                        <span className="text-neutral-400 tabular-nums shrink-0">
                          {apkFile
                            ? formatFileSize(apkFile.size)
                            : !clearExistingApk && existingApkSize > 0
                              ? formatFileSize(existingApkSize)
                              : 'Browse'}
                        </span>
                      </label>
                      <input
                        id="app-apk-upload"
                        type="file"
                        accept=".apk"
                        onChange={(e) => {
                          const picked = e.target.files?.[0] ?? null;
                          setApkFile(picked);
                          if (picked) setClearExistingApk(false);
                        }}
                        className="hidden"
                      />
                      {(apkFile || (!clearExistingApk && existingApkName)) && (
                        <button
                          type="button"
                          onClick={() => {
                            setApkFile(null);
                            setClearExistingApk(true);
                          }}
                          className="mt-1.5 text-xs font-bold text-neutral-400 hover:text-white cursor-pointer"
                        >
                          Remove APK attachment
                        </button>
                      )}
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      {editingAppId && (
                        <button
                          type="button"
                          onClick={resetAppEditor}
                          className="px-4 py-2.5 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={savingApp}
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                        <span>
                          {savingApp
                            ? 'Uploading...'
                            : editingAppId
                              ? 'Save App Changes'
                              : 'Publish App'}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right: Published & Draft Apps List */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                      Uploaded Applications ({storeApps.length})
                    </h2>
                  </div>

                  {storeAppsLoading ? (
                    <p className="text-sm font-normal text-neutral-400 py-6">
                      Loading applications...
                    </p>
                  ) : storeApps.length === 0 ? (
                    <div className="p-8 bg-neutral-950 border border-white/15 text-center">
                      <p className="text-sm font-normal text-neutral-400">
                        No applications uploaded yet. Use the form on the left
                        to add an app with icon, screenshots, and APK file.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {storeApps.map((appItem) => (
                        <div
                          key={appItem.id}
                          className="p-5 bg-neutral-950 border border-white/15 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                          <div className="flex items-start gap-4 min-w-0">
                            <div className="w-12 h-12 rounded-full border border-white/25 bg-black flex items-center justify-center overflow-hidden shrink-0">
                              {appItem.iconUrl ? (
                                <img
                                  src={appItem.iconUrl}
                                  alt={appItem.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Smartphone className="w-5 h-5 text-neutral-400" />
                              )}
                            </div>
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-normal text-neutral-400 tabular-nums">
                                <span>v{appItem.version || '1.0.0'}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {appItem.screenshots.length} screenshots
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {appItem.hasApk
                                    ? `${appItem.apkFileName} (${formatFileSize(appItem.apkSizeBytes)})`
                                    : 'No APK'}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    appItem.status === 'published'
                                      ? 'text-white font-bold'
                                      : 'text-neutral-400'
                                  }
                                >
                                  {appItem.status === 'published'
                                    ? 'Published'
                                    : 'Draft'}
                                </span>
                              </div>

                              <h3 className="text-base font-bold text-white leading-snug">
                                {appItem.name}
                              </h3>

                              <p className="text-xs font-normal text-neutral-300 line-clamp-2">
                                {appItem.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => void handleToggleAppStatus(appItem)}
                              className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {appItem.status === 'published'
                                ? 'Unpublish'
                                : 'Publish'}
                            </button>

                            <button
                              type="button"
                              onClick={() => startEditApp(appItem)}
                              aria-label={`Edit ${appItem.name}`}
                              className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            {confirmDeleteStoreAppId === appItem.id ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleDeleteApp(appItem.id)
                                  }
                                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-neutral-200 cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDeleteStoreAppId(null)
                                  }
                                  className="px-2.5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-neutral-300 hover:text-white cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDeleteStoreAppId(appItem.id)
                                }
                                aria-label={`Delete ${appItem.name}`}
                                className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

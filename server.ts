import 'dotenv/config';
import express from 'express';
import type {Request, Response, NextFunction} from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

type NewsCategory = 'Company' | 'Brand' | 'Product' | 'Press';
type NewsStatus = 'published' | 'draft';
type JobStatus = 'published' | 'draft';
type EmploymentType = 'Full-Time' | 'Part-Time' | 'Contract';
type ApplicationStatus = 'new' | 'reviewed' | 'shortlisted';

interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  summary: string;
  content: string;
  publishedDate: string;
  status: NewsStatus;
  createdAt: string;
  updatedAt: string;
}

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  description: string;
  qualifications: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  contactNumber: string;
  email: string;
  notes: string;
  cvFileName?: string;
  cvStoredName?: string;
  status: ApplicationStatus;
  submittedAt: string;
}

interface AdminAuthRecord {
  username?: string;
  salt: string;
  hash: string;
}

type AppStatus = 'published' | 'draft';

interface StoredAppEntry {
  id: string;
  name: string;
  version: string;
  description: string;
  iconStoredName: string;
  screenshotStoredNames: string[];
  apkStoredName: string;
  apkFileName: string;
  apkSizeBytes: number;
  status: AppStatus;
  createdAt: string;
  updatedAt: string;
}

interface NewsStore {
  adminAuth: AdminAuthRecord | null;
  articles: NewsArticle[];
  jobs: JobPosting[];
  applications: JobApplication[];
  apps: StoredAppEntry[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isCompiledBundle =
  !fs.existsSync(path.resolve(__dirname, 'package.json')) &&
  fs.existsSync(path.resolve(__dirname, 'index.html'));
const ROOT_DIR = isCompiledBundle ? path.resolve(__dirname, '..') : __dirname;

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const CV_DIR = path.resolve(DATA_DIR, 'uploads');
const APPS_UPLOAD_DIR = path.resolve(DATA_DIR, 'app-assets');
const STORE_PATH = path.resolve(DATA_DIR, 'news-store.json');

if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store path configuration');
}
if (!CV_DIR.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid CV directory configuration');
}
if (!APPS_UPLOAD_DIR.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid apps asset directory configuration');
}

const ALLOWED_CV_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const MAX_CV_BYTES = 5 * 1024 * 1024;
const ALLOWED_APP_IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const ALLOWED_APK_EXTENSIONS = new Set(['.apk']);
const MAX_ICON_BYTES = 5 * 1024 * 1024;
const MAX_SCREENSHOT_BYTES = 10 * 1024 * 1024;
const MAX_APK_BYTES = 100 * 1024 * 1024;
const SAFE_APP_IMAGE_REGEX = /^[0-9a-f-]{36}\.(png|jpe?g|webp)$/i;
const SAFE_APK_REGEX = /^[0-9a-f-]{36}\.apk$/i;

const TOKEN_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const VALID_CATEGORIES = new Set<NewsCategory>([
  'Company',
  'Brand',
  'Product',
  'Press',
]);
const VALID_STATUSES = new Set<NewsStatus>(['published', 'draft']);
const VALID_EMPLOYMENT_TYPES = new Set<EmploymentType>([
  'Full-Time',
  'Part-Time',
  'Contract',
]);
const VALID_APP_STATUSES = new Set<ApplicationStatus>([
  'new',
  'reviewed',
  'shortlisted',
]);
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

const SEED_ARTICLES: NewsArticle[] = [
  {
    id: 'adambridge-garments-expansion-2026',
    title:
      'Adambridge Private Limited Expands Garments Manufacturing & Quality Unit in Valanchery',
    category: 'Company',
    summary:
      'Expanded apparel production lines and multi-stage fabric quality inspection now operational at our Moochikal, Valanchery manufacturing hub.',
    content:
      'Adambridge Private Limited (CIN: U17299KL2021PTC067793) has expanded its core garments manufacturing facility at Building No. 17/412-A, Moochikal, Valanchery PO, Kerala.\n\nThe upgraded floor strengthens our daily cut-and-sew capacity, fabric grading, and stitch inspection across infant wear, menswear, and lifestyle clothing lines.\n\nWholesale partners and trade inquiries can connect directly with our Valanchery office via Connect@adambridge.in or +91 7760890101.',
    publishedDate: '2026-11-15',
    status: 'published',
    createdAt: '2026-11-15T09:00:00.000Z',
    updatedAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'career-development-programs-2026',
    title:
      'New Cohort Opens for Adambridge Garments Career Development Programs',
    category: 'Press',
    summary:
      'Structured skill training in garment tailoring, quality assurance, and production supervision launched for emerging apparel professionals in Kerala.',
    content:
      'A defining pillar of Adambridge Private Limited is our structured Career Development Program integrated directly with our garments manufacturing operations.\n\nParticipants receive practical hands-on training in pattern cutting, industrial stitching workflows, fabric GSM inspection, and floor supervision—creating clear career pathways within our manufacturing units.\n\nInterested candidates can explore open tracks and apply directly on the Career page.',
    publishedDate: '2026-11-10',
    status: 'published',
    createdAt: '2026-11-10T10:30:00.000Z',
    updatedAt: '2026-11-10T10:30:00.000Z',
  },
  {
    id: 'apparel-brands-portfolio-2026',
    title:
      'Four Apparel Pillars: ADB, Babylu, John Pilot & Zaiyara Manufactured Under Adambridge',
    category: 'Brand',
    summary:
      'How our four garment brand divisions serve infant care, contemporary menswear, and lifestyle apparel with unified quality standards.',
    content:
      'Adambridge Private Limited manufactures and manages four specialized apparel brands—ADB, Babylu, John Pilot, and Zaiyara—backed by our centralized Valanchery production lines and our dedicated in-house application development team.\n\nFrom soft cotton infant essentials under Babylu to structured collections under John Pilot and Zaiyara, every garment passes rigorous stitch and fabric inspection before dispatch.',
    publishedDate: '2026-11-04',
    status: 'published',
    createdAt: '2026-11-04T08:00:00.000Z',
    updatedAt: '2026-11-04T08:00:00.000Z',
  },
];

const SEED_JOBS: JobPosting[] = [
  {
    id: 'job-garment-production-supervisor',
    title: 'Garment Production & Quality Supervisor',
    department: 'Garments Manufacturing',
    location: 'Valanchery, Kerala',
    employmentType: 'Full-Time',
    description:
      'Oversee daily cut-and-sew production lines, monitor fabric GSM and stitch quality across Babylu, John Pilot, and Zaiyara batches, and mentor floor trainees.',
    qualifications:
      'Diploma or degree in Apparel Production / Textile Technology or 2+ years garment floor supervision experience; strong leadership in Malayalam and English.',
    status: 'published',
    createdAt: '2026-11-12T09:00:00.000Z',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'job-career-program-trainee',
    title: 'Apparel Career Development Trainee',
    department: 'Career Development Program',
    location: 'Valanchery, Kerala',
    employmentType: 'Full-Time',
    description:
      'Join Adambridge’s structured career development track with hands-on training in pattern grading, industrial tailoring operations, and garment quality inspection.',
    qualifications:
      'Plus Two / ITI / Apparel Craft trainees or motivated freshers looking to build a long-term career in garments manufacturing and operations.',
    status: 'published',
    createdAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-11-10T09:00:00.000Z',
  },
  {
    id: 'job-application-developer',
    title: 'Application Developer (In-House Tech Team)',
    department: 'Application Development',
    location: 'Valanchery / Hybrid',
    employmentType: 'Full-Time',
    description:
      'Work inside Adambridge’s dedicated application development team building internal garment inventory tools, production dashboards, and brand web portals.',
    qualifications:
      'Bachelor degree in Computer Science or practical full-stack portfolio; proficiency in TypeScript, React, Node.js, and REST APIs.',
    status: 'published',
    createdAt: '2026-11-05T09:00:00.000Z',
    updatedAt: '2026-11-05T09:00:00.000Z',
  },
];

function ensureStore(): NewsStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: NewsStore = {
      adminAuth: null,
      articles: SEED_ARTICLES,
      jobs: SEED_JOBS,
      applications: [],
      apps: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<NewsStore>;
    const store: NewsStore = {
      adminAuth: parsed.adminAuth ?? null,
      articles: Array.isArray(parsed.articles) ? parsed.articles : SEED_ARTICLES,
      jobs: Array.isArray(parsed.jobs) ? parsed.jobs : SEED_JOBS,
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      apps: Array.isArray(parsed.apps) ? parsed.apps : [],
    };
    if (
      !Array.isArray(parsed.jobs) ||
      !Array.isArray(parsed.applications) ||
      !Array.isArray(parsed.apps)
    ) {
      saveStore(store);
    }
    return store;
  } catch {
    const fallback: NewsStore = {
      adminAuth: null,
      articles: SEED_ARTICLES,
      jobs: SEED_JOBS,
      applications: [],
      apps: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function saveStore(store: NewsStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  const tmpPath = path.resolve(DATA_DIR, `news-store.${process.pid}.tmp`);
  if (!tmpPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function hashPassword(
  password: string,
  username?: string,
  saltHex?: string,
): AdminAuthRecord {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return {
    ...(username ? {username} : {}),
    salt,
    hash: derived,
  };
}

function verifyScryptPassword(password: string, record: AdminAuthRecord): boolean {
  const derived = crypto.scryptSync(password, record.salt, 64);
  const stored = Buffer.from(record.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function verifyEnvPasscode(candidate: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 1000 * 60 * 60 * 12,
    }),
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');

  const bufA = Buffer.from(providedSig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length) return false;
  if (!crypto.timingSafeEqual(bufA, bufB)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as {role?: string; exp?: number};
    return (
      decoded.role === 'admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Authentication required.'});
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({error: 'Session expired or invalid.'});
    return;
  }
  next();
}

function validateArticlePayload(body: unknown): {
  valid: boolean;
  error?: string;
  data?: {
    title: string;
    category: NewsCategory;
    summary: string;
    content: string;
    publishedDate: string;
    status: NewsStatus;
  };
} {
  if (!body || typeof body !== 'object') {
    return {valid: false, error: 'Invalid request payload.'};
  }
  const obj = body as Record<string, unknown>;
  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  const category =
    typeof obj.category === 'string'
      ? (obj.category.trim() as NewsCategory)
      : ('Company' as NewsCategory);
  const summary = typeof obj.summary === 'string' ? obj.summary.trim() : '';
  const content = typeof obj.content === 'string' ? obj.content.trim() : '';
  const publishedDate =
    typeof obj.publishedDate === 'string' ? obj.publishedDate.trim() : '';
  const status =
    typeof obj.status === 'string'
      ? (obj.status.trim() as NewsStatus)
      : ('published' as NewsStatus);

  if (title.length < 3 || title.length > 160) {
    return {valid: false, error: 'Title must be between 3 and 160 characters.'};
  }
  if (!VALID_CATEGORIES.has(category)) {
    return {valid: false, error: 'Invalid category selected.'};
  }
  if (summary.length < 10 || summary.length > 400) {
    return {
      valid: false,
      error: 'Summary must be between 10 and 400 characters.',
    };
  }
  if (content.length < 10 || content.length > 8000) {
    return {
      valid: false,
      error: 'Article content must be between 10 and 8000 characters.',
    };
  }
  if (!DATE_REGEX.test(publishedDate)) {
    return {valid: false, error: 'Publish date must use YYYY-MM-DD format.'};
  }
  if (!VALID_STATUSES.has(status)) {
    return {valid: false, error: 'Invalid status selected.'};
  }

  return {
    valid: true,
    data: {title, category, summary, content, publishedDate, status},
  };
}

function validateJobPayload(body: unknown): {
  valid: boolean;
  error?: string;
  data?: {
    title: string;
    department: string;
    location: string;
    employmentType: EmploymentType;
    description: string;
    qualifications: string;
    status: JobStatus;
  };
} {
  if (!body || typeof body !== 'object') {
    return {valid: false, error: 'Invalid request payload.'};
  }
  const obj = body as Record<string, unknown>;
  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  const department =
    typeof obj.department === 'string' ? obj.department.trim() : '';
  const location = typeof obj.location === 'string' ? obj.location.trim() : '';
  const employmentType =
    typeof obj.employmentType === 'string'
      ? (obj.employmentType.trim() as EmploymentType)
      : ('Full-Time' as EmploymentType);
  const description =
    typeof obj.description === 'string' ? obj.description.trim() : '';
  const qualifications =
    typeof obj.qualifications === 'string' ? obj.qualifications.trim() : '';
  const status =
    typeof obj.status === 'string'
      ? (obj.status.trim() as JobStatus)
      : ('published' as JobStatus);

  if (title.length < 2 || title.length > 140) {
    return {
      valid: false,
      error: 'Job title must be between 2 and 140 characters.',
    };
  }
  if (department.length < 2 || department.length > 80) {
    return {
      valid: false,
      error: 'Department must be between 2 and 80 characters.',
    };
  }
  if (location.length < 2 || location.length > 120) {
    return {
      valid: false,
      error: 'Location must be between 2 and 120 characters.',
    };
  }
  if (!VALID_EMPLOYMENT_TYPES.has(employmentType)) {
    return {valid: false, error: 'Invalid employment type selected.'};
  }
  if (description.length < 10 || description.length > 4000) {
    return {
      valid: false,
      error: 'Job description must be between 10 and 4000 characters.',
    };
  }
  if (qualifications.length < 5 || qualifications.length > 2000) {
    return {
      valid: false,
      error: 'Qualifications must be between 5 and 2000 characters.',
    };
  }
  if (!VALID_STATUSES.has(status)) {
    return {valid: false, error: 'Invalid visibility status selected.'};
  }

  return {
    valid: true,
    data: {
      title,
      department,
      location,
      employmentType,
      description,
      qualifications,
      status,
    },
  };
}

function sortByDateDesc(articles: NewsArticle[]): NewsArticle[] {
  return [...articles].sort((a, b) => {
    const dateDiff = b.publishedDate.localeCompare(a.publishedDate);
    if (dateDiff !== 0) return dateDiff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

function sortByCreatedDesc<T extends {createdAt?: string; submittedAt?: string}>(
  items: T[],
): T[] {
  return [...items].sort((a, b) => {
    const tA = a.submittedAt ?? a.createdAt ?? '';
    const tB = b.submittedAt ?? b.createdAt ?? '';
    return tB.localeCompare(tA);
  });
}

function resolveAppAssetPath(fileName: string): string | null {
  const clean = fileName.trim();
  if (!clean) return null;
  const resolved = path.resolve(APPS_UPLOAD_DIR, clean);
  if (!resolved.startsWith(APPS_UPLOAD_DIR + path.sep)) return null;
  return resolved;
}

function toPublicAppEntry(item: StoredAppEntry) {
  return {
    id: item.id,
    name: item.name,
    version: item.version,
    description: item.description,
    iconUrl: item.iconStoredName
      ? `/api/app-assets/${encodeURIComponent(item.iconStoredName)}`
      : '',
    screenshots: item.screenshotStoredNames.map(
      (s) => `/api/app-assets/${encodeURIComponent(s)}`,
    ),
    apkFileName: item.apkFileName,
    apkSizeBytes: item.apkSizeBytes,
    hasApk: Boolean(item.apkStoredName),
    status: item.status,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

function extractStoredAssetNameFromInput(val: unknown): string {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed) return '';
  const prefix = '/api/app-assets/';
  if (trimmed.startsWith(prefix)) {
    return decodeURIComponent(trimmed.slice(prefix.length));
  }
  return trimmed;
}

function cleanupUnusedAppFiles(
  store: NewsStore,
  candidateFileNames: string[],
): void {
  const stillReferenced = new Set<string>();
  for (const appItem of store.apps) {
    if (appItem.iconStoredName) stillReferenced.add(appItem.iconStoredName);
    if (appItem.apkStoredName) stillReferenced.add(appItem.apkStoredName);
    for (const s of appItem.screenshotStoredNames) {
      stillReferenced.add(s);
    }
  }
  for (const fileName of candidateFileNames) {
    if (!fileName || stillReferenced.has(fileName)) continue;
    const p = resolveAppAssetPath(fileName);
    if (p && fs.existsSync(p)) {
      fs.unlinkSync(p);
    }
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use('/api/applications', express.json({limit: '8mb'}));
  app.use(
    '/api/admin/apps/upload',
    express.raw({type: 'application/octet-stream', limit: '105mb'}),
  );
  app.use(express.json({limit: '256kb'}));

  // Public News API
  app.get('/api/news', (_req: Request, res: Response) => {
    const store = ensureStore();
    const published = sortByDateDesc(
      store.articles.filter((item) => item.status === 'published'),
    );
    res.json({articles: published});
  });

  // Public Career Jobs API
  app.get('/api/jobs', (_req: Request, res: Response) => {
    const store = ensureStore();
    const published = sortByCreatedDesc(
      store.jobs.filter((job) => job.status === 'published'),
    );
    res.json({jobs: published});
  });

  // Public Apps API
  app.get('/api/apps', (_req: Request, res: Response) => {
    const store = ensureStore();
    const published = sortByCreatedDesc(
      store.apps.filter((item) => item.status === 'published'),
    ).map(toPublicAppEntry);
    res.json({apps: published});
  });

  app.get('/api/apps/:id', (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({error: 'App ID is required.'});
      return;
    }
    const store = ensureStore();
    const found = store.apps.find(
      (item) => item.id === id && item.status === 'published',
    );
    if (!found) {
      res.status(404).json({error: 'Application not found.'});
      return;
    }
    res.json({app: toPublicAppEntry(found)});
  });

  // Public App Image Assets (icons & screenshots only)
  app.get('/api/app-assets/:fileName', (req: Request, res: Response) => {
    const fileName =
      typeof req.params.fileName === 'string' ? req.params.fileName.trim() : '';
    if (!SAFE_APP_IMAGE_REGEX.test(fileName)) {
      res.status(404).json({error: 'Asset not found.'});
      return;
    }
    const targetPath = resolveAppAssetPath(fileName);
    if (!targetPath || !fs.existsSync(targetPath)) {
      res.status(404).json({error: 'Asset not found.'});
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(targetPath);
  });

  // Public APK Download
  app.get('/api/apps/:id/download', (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({error: 'App ID is required.'});
      return;
    }
    const store = ensureStore();
    const found = store.apps.find(
      (item) => item.id === id && item.status === 'published',
    );
    if (!found || !found.apkStoredName || !SAFE_APK_REGEX.test(found.apkStoredName)) {
      res.status(404).json({error: 'APK package is unavailable.'});
      return;
    }
    const filePath = resolveAppAssetPath(found.apkStoredName);
    if (!filePath || !fs.existsSync(filePath)) {
      res.status(404).json({error: 'APK file not found on server.'});
      return;
    }
    const safeDownloadName = (found.apkFileName || `${found.name}.apk`)
      .replace(/["\r\n/\\]/g, '_')
      .slice(0, 120);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.download(
      filePath,
      safeDownloadName.toLowerCase().endsWith('.apk')
        ? safeDownloadName
        : `${safeDownloadName}.apk`,
    );
  });

  // Public Job Application Submission API
  app.post('/api/applications', (req: Request, res: Response) => {
    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({error: 'Invalid application payload.'});
      return;
    }

    const obj = req.body as Record<string, unknown>;
    const jobId = typeof obj.jobId === 'string' ? obj.jobId.trim() : '';
    const applicantName =
      typeof obj.applicantName === 'string' ? obj.applicantName.trim() : '';
    const contactNumber =
      typeof obj.contactNumber === 'string' ? obj.contactNumber.trim() : '';
    const email = typeof obj.email === 'string' ? obj.email.trim() : '';
    const notes = typeof obj.notes === 'string' ? obj.notes.trim() : '';

    if (!jobId) {
      res.status(400).json({error: 'Please select a valid job position.'});
      return;
    }
    if (applicantName.length < 2 || applicantName.length > 120) {
      res
        .status(400)
        .json({error: 'Full name is required (2–120 characters).'});
      return;
    }
    const normalizedPhone = contactNumber.replace(/[\s()-]/g, '');
    if (!/^(\+91\d{10}|\d{10})$/.test(normalizedPhone)) {
      res.status(400).json({
        error:
          'Contact number must be 10 digits, or 12 digits starting with +91.',
      });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({error: 'Please provide a valid email address.'});
      return;
    }
    if (notes.length > 2000) {
      res
        .status(400)
        .json({error: 'Notes must be 2000 characters or fewer.'});
      return;
    }

    const store = ensureStore();
    const job = store.jobs.find(
      (item) => item.id === jobId && item.status === 'published',
    );
    if (!job) {
      res
        .status(404)
        .json({error: 'This job position is no longer accepting applications.'});
      return;
    }

    let cvFileName: string | undefined;
    let cvStoredName: string | undefined;

    if (obj.cvFile !== undefined && obj.cvFile !== null) {
      if (typeof obj.cvFile !== 'object') {
        res.status(400).json({error: 'Invalid CV attachment payload.'});
        return;
      }
      const cvObj = obj.cvFile as Record<string, unknown>;
      const rawName =
        typeof cvObj.fileName === 'string' ? cvObj.fileName.trim() : '';
      const rawBase64 =
        typeof cvObj.dataBase64 === 'string' ? cvObj.dataBase64.trim() : '';

      if (!rawName || !rawBase64) {
        res.status(400).json({error: 'Invalid CV file data.'});
        return;
      }

      const ext = path.extname(rawName).toLowerCase();
      if (!ALLOWED_CV_EXTENSIONS.has(ext)) {
        res
          .status(400)
          .json({error: 'CV must be a PDF, DOC, or DOCX file.'});
        return;
      }

      const base64Body = rawBase64.includes(',')
        ? rawBase64.split(',').pop() ?? ''
        : rawBase64;
      const buffer = Buffer.from(base64Body, 'base64');
      if (buffer.length === 0 || buffer.length > MAX_CV_BYTES) {
        res
          .status(400)
          .json({error: 'CV file size must be 5 MB or smaller.'});
        return;
      }

      fs.mkdirSync(CV_DIR, {recursive: true});
      const safeDisplayName = path
        .basename(rawName)
        .replace(/[^a-zA-Z0-9._ -]/g, '_')
        .slice(0, 120);
      const storedName = `${crypto.randomUUID()}${ext}`;
      const targetPath = path.resolve(CV_DIR, storedName);
      if (!targetPath.startsWith(CV_DIR + path.sep)) {
        res.status(400).json({error: 'Invalid CV file path.'});
        return;
      }
      fs.writeFileSync(targetPath, buffer);
      cvFileName = safeDisplayName || `cv${ext}`;
      cvStoredName = storedName;
    }

    const application: JobApplication = {
      id: crypto.randomUUID(),
      jobId: job.id,
      jobTitle: job.title,
      applicantName,
      contactNumber,
      email,
      notes,
      ...(cvFileName ? {cvFileName} : {}),
      ...(cvStoredName ? {cvStoredName} : {}),
      status: 'new',
      submittedAt: new Date().toISOString(),
    };

    store.applications.unshift(application);
    saveStore(store);

    res.status(201).json({
      submitted: true,
      applicationId: application.id,
      jobTitle: job.title,
    });
  });

  // Admin Auth Status
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const store = ensureStore();
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const claimed = Boolean(store.adminAuth);
    res.json({
      configured: envConfigured || claimed,
      envConfigured,
      claimed,
    });
  });

  // First-Run Admin Credentials Setup
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      res
        .status(409)
        .json({error: 'Admin credentials are already configured on the server.'});
      return;
    }
    const store = ensureStore();
    if (store.adminAuth) {
      res.status(409).json({error: 'Admin credentials have already been claimed.'});
      return;
    }
    const body = req.body as Record<string, unknown> | undefined;
    const username =
      typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    if (username.length < 3 || username.length > 64) {
      res
        .status(400)
        .json({error: 'Username must be between 3 and 64 characters.'});
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res
        .status(400)
        .json({error: 'Password must be between 8 and 128 characters.'});
      return;
    }

    store.adminAuth = hashPassword(password, username);
    saveStore(store);

    const token = signAdminToken();
    res.status(201).json({token});
  });

  // Admin Sign In
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const username =
      typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!username || !password) {
      res.status(400).json({error: 'Username and password are required.'});
      return;
    }

    const envUsername = process.env.ADMIN_USERNAME?.trim();
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const store = ensureStore();

    if (envPasscode) {
      const usernameValid = envUsername
        ? verifyEnvPasscode(username, envUsername)
        : true;
      const passwordValid = verifyEnvPasscode(password, envPasscode);
      if (!usernameValid || !passwordValid) {
        res.status(401).json({error: 'Invalid username or password.'});
        return;
      }
      res.json({token: signAdminToken()});
      return;
    }

    if (!store.adminAuth) {
      res.status(400).json({
        error: 'Admin credentials are not configured yet. Please complete setup.',
      });
      return;
    }

    const expectedUser = store.adminAuth.username;
    const userMatches = expectedUser
      ? verifyEnvPasscode(username, expectedUser)
      : true;
    const passwordMatches = verifyScryptPassword(password, store.adminAuth);

    if (!userMatches || !passwordMatches) {
      res.status(401).json({error: 'Invalid username or password.'});
      return;
    }

    res.json({token: signAdminToken()});
  });

  // Session check
  app.get('/api/admin/session', requireAdmin, (_req: Request, res: Response) => {
    res.json({authenticated: true});
  });

  // Protected Admin News CRUD
  app.get('/api/admin/news', requireAdmin, (_req: Request, res: Response) => {
    const store = ensureStore();
    res.json({articles: sortByDateDesc(store.articles)});
  });

  app.post('/api/admin/news', requireAdmin, (req: Request, res: Response) => {
    const validation = validateArticlePayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({error: validation.error});
      return;
    }

    const store = ensureStore();
    const now = new Date().toISOString();
    const article: NewsArticle = {
      id: crypto.randomUUID(),
      ...validation.data,
      createdAt: now,
      updatedAt: now,
    };
    store.articles.unshift(article);
    saveStore(store);

    res.status(201).json({article});
  });

  app.put('/api/admin/news/:id', requireAdmin, (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({error: 'Article ID is required.'});
      return;
    }
    const validation = validateArticlePayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({error: validation.error});
      return;
    }

    const store = ensureStore();
    const idx = store.articles.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({error: 'Article not found.'});
      return;
    }

    const existing = store.articles[idx];
    const updated: NewsArticle = {
      ...existing,
      ...validation.data,
      updatedAt: new Date().toISOString(),
    };
    store.articles[idx] = updated;
    saveStore(store);

    res.json({article: updated});
  });

  app.delete(
    '/api/admin/news/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!id) {
        res.status(400).json({error: 'Article ID is required.'});
        return;
      }

      const store = ensureStore();
      const before = store.articles.length;
      store.articles = store.articles.filter((item) => item.id !== id);
      if (store.articles.length === before) {
        res.status(404).json({error: 'Article not found.'});
        return;
      }
      saveStore(store);
      res.json({deleted: true});
    },
  );

  // Protected Admin Jobs CRUD
  app.get('/api/admin/jobs', requireAdmin, (_req: Request, res: Response) => {
    const store = ensureStore();
    res.json({jobs: sortByCreatedDesc(store.jobs)});
  });

  app.post('/api/admin/jobs', requireAdmin, (req: Request, res: Response) => {
    const validation = validateJobPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({error: validation.error});
      return;
    }

    const store = ensureStore();
    const now = new Date().toISOString();
    const job: JobPosting = {
      id: crypto.randomUUID(),
      ...validation.data,
      createdAt: now,
      updatedAt: now,
    };
    store.jobs.unshift(job);
    saveStore(store);

    res.status(201).json({job});
  });

  app.put('/api/admin/jobs/:id', requireAdmin, (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({error: 'Job ID is required.'});
      return;
    }
    const validation = validateJobPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({error: validation.error});
      return;
    }

    const store = ensureStore();
    const idx = store.jobs.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({error: 'Job posting not found.'});
      return;
    }

    const existing = store.jobs[idx];
    const updated: JobPosting = {
      ...existing,
      ...validation.data,
      updatedAt: new Date().toISOString(),
    };
    store.jobs[idx] = updated;
    saveStore(store);

    res.json({job: updated});
  });

  app.delete(
    '/api/admin/jobs/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!id) {
        res.status(400).json({error: 'Job ID is required.'});
        return;
      }

      const store = ensureStore();
      const before = store.jobs.length;
      store.jobs = store.jobs.filter((item) => item.id !== id);
      if (store.jobs.length === before) {
        res.status(404).json({error: 'Job posting not found.'});
        return;
      }
      saveStore(store);
      res.json({deleted: true});
    },
  );

  // Protected Admin Applications Read/Manage
  app.get(
    '/api/admin/applications',
    requireAdmin,
    (_req: Request, res: Response) => {
      const store = ensureStore();
      const sanitized = sortByCreatedDesc(store.applications).map(
        ({cvStoredName: _hidden, ...rest}) => rest,
      );
      res.json({applications: sanitized});
    },
  );

  app.get(
    '/api/admin/applications/:id/cv',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!id) {
        res.status(400).json({error: 'Application ID is required.'});
        return;
      }
      const store = ensureStore();
      const application = store.applications.find((item) => item.id === id);
      if (!application || !application.cvStoredName) {
        res.status(404).json({error: 'CV file not found for this application.'});
        return;
      }
      const filePath = path.resolve(CV_DIR, application.cvStoredName);
      if (!filePath.startsWith(CV_DIR + path.sep) || !fs.existsSync(filePath)) {
        res.status(404).json({error: 'CV file is unavailable.'});
        return;
      }
      const downloadName = (application.cvFileName ?? 'candidate_cv.pdf').replace(
        /["\r\n]/g,
        '_',
      );
      res.download(filePath, downloadName);
    },
  );

  app.patch(
    '/api/admin/applications/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      const body = req.body as Record<string, unknown> | undefined;
      const nextStatus =
        typeof body?.status === 'string'
          ? (body.status.trim() as ApplicationStatus)
          : ('' as ApplicationStatus);

      if (!id || !VALID_APP_STATUSES.has(nextStatus)) {
        res.status(400).json({error: 'Valid application ID and status required.'});
        return;
      }

      const store = ensureStore();
      const idx = store.applications.findIndex((item) => item.id === id);
      if (idx === -1) {
        res.status(404).json({error: 'Application not found.'});
        return;
      }

      store.applications[idx] = {
        ...store.applications[idx],
        status: nextStatus,
      };
      saveStore(store);
      const {cvStoredName: _hidden, ...sanitizedApp} = store.applications[idx];
      res.json({application: sanitizedApp});
    },
  );

  app.delete(
    '/api/admin/applications/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!id) {
        res.status(400).json({error: 'Application ID is required.'});
        return;
      }
      const store = ensureStore();
      const target = store.applications.find((item) => item.id === id);
      if (!target) {
        res.status(404).json({error: 'Application not found.'});
        return;
      }
      if (target.cvStoredName) {
        const cvPath = path.resolve(CV_DIR, target.cvStoredName);
        if (cvPath.startsWith(CV_DIR + path.sep) && fs.existsSync(cvPath)) {
          fs.unlinkSync(cvPath);
        }
      }
      store.applications = store.applications.filter((item) => item.id !== id);
      saveStore(store);
      res.json({deleted: true});
    },
  );

  // Protected Admin App Asset Upload (Icon, Screenshots, APK binary)
  app.post(
    '/api/admin/apps/upload',
    requireAdmin,
    (req: Request, res: Response) => {
      const kindHeader = req.headers['x-upload-kind'];
      const rawFileNameHeader = req.headers['x-file-name'];
      const kind = typeof kindHeader === 'string' ? kindHeader.trim() : '';
      const rawName =
        typeof rawFileNameHeader === 'string'
          ? decodeURIComponent(rawFileNameHeader).trim()
          : '';

      if (kind !== 'icon' && kind !== 'screenshot' && kind !== 'apk') {
        res.status(400).json({error: 'Invalid upload kind specified.'});
        return;
      }

      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({error: 'Uploaded file payload is empty.'});
        return;
      }

      const ext = path.extname(rawName).toLowerCase();
      if (kind === 'apk') {
        if (!ALLOWED_APK_EXTENSIONS.has(ext)) {
          res.status(400).json({error: 'Only .apk files are permitted.'});
          return;
        }
        if (req.body.length > MAX_APK_BYTES) {
          res.status(400).json({error: 'APK file size must be 100 MB or smaller.'});
          return;
        }
      } else {
        if (!ALLOWED_APP_IMAGE_EXTENSIONS.has(ext)) {
          res
            .status(400)
            .json({error: 'Images must be PNG, JPG, or WEBP format.'});
          return;
        }
        const limit = kind === 'icon' ? MAX_ICON_BYTES : MAX_SCREENSHOT_BYTES;
        if (req.body.length > limit) {
          res.status(400).json({
            error:
              kind === 'icon'
                ? 'App icon must be 5 MB or smaller.'
                : 'Each screenshot must be 10 MB or smaller.',
          });
          return;
        }
      }

      fs.mkdirSync(APPS_UPLOAD_DIR, {recursive: true});
      const storedName = `${crypto.randomUUID()}${ext}`;
      const targetPath = resolveAppAssetPath(storedName);
      if (!targetPath) {
        res.status(400).json({error: 'Invalid asset destination path.'});
        return;
      }
      fs.writeFileSync(targetPath, req.body);

      const safeOriginal = path
        .basename(rawName)
        .replace(/[^a-zA-Z0-9._ -]/g, '_')
        .slice(0, 120);

      res.status(201).json({
        storedName,
        originalName: safeOriginal || storedName,
        sizeBytes: req.body.length,
        url:
          kind === 'apk'
            ? ''
            : `/api/app-assets/${encodeURIComponent(storedName)}`,
      });
    },
  );

  // Protected Admin Apps CRUD
  app.get('/api/admin/apps', requireAdmin, (_req: Request, res: Response) => {
    const store = ensureStore();
    res.json({apps: sortByCreatedDesc(store.apps).map(toPublicAppEntry)});
  });

  app.post('/api/admin/apps', requireAdmin, (req: Request, res: Response) => {
    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({error: 'Invalid app payload.'});
      return;
    }
    const obj = req.body as Record<string, unknown>;
    const name = typeof obj.name === 'string' ? obj.name.trim() : '';
    const version =
      typeof obj.version === 'string' && obj.version.trim()
        ? obj.version.trim().slice(0, 40)
        : '1.0.0';
    const description =
      typeof obj.description === 'string' ? obj.description.trim() : '';
    const status =
      typeof obj.status === 'string'
        ? (obj.status.trim() as AppStatus)
        : ('published' as AppStatus);

    if (name.length < 2 || name.length > 120) {
      res
        .status(400)
        .json({error: 'App name must be between 2 and 120 characters.'});
      return;
    }
    if (description.length < 10 || description.length > 8000) {
      res
        .status(400)
        .json({error: 'Description must be between 10 and 8000 characters.'});
      return;
    }
    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({error: 'Invalid visibility status selected.'});
      return;
    }

    const iconCandidate = extractStoredAssetNameFromInput(obj.iconStoredName);
    if (
      iconCandidate &&
      (!SAFE_APP_IMAGE_REGEX.test(iconCandidate) ||
        !fs.existsSync(resolveAppAssetPath(iconCandidate) ?? ''))
    ) {
      res.status(400).json({error: 'Uploaded app icon reference is invalid.'});
      return;
    }

    const rawScreens = Array.isArray(obj.screenshotStoredNames)
      ? obj.screenshotStoredNames
      : [];
    if (rawScreens.length > 8) {
      res.status(400).json({error: 'Maximum 8 screenshots allowed per app.'});
      return;
    }
    const screenshotStoredNames: string[] = [];
    for (const s of rawScreens) {
      const candidate = extractStoredAssetNameFromInput(s);
      if (
        !candidate ||
        !SAFE_APP_IMAGE_REGEX.test(candidate) ||
        !fs.existsSync(resolveAppAssetPath(candidate) ?? '')
      ) {
        res.status(400).json({error: 'One or more screenshot references are invalid.'});
        return;
      }
      screenshotStoredNames.push(candidate);
    }

    const apkCandidate = extractStoredAssetNameFromInput(obj.apkStoredName);
    let apkStoredName = '';
    let apkFileName = '';
    let apkSizeBytes = 0;
    if (apkCandidate) {
      const apkPath = resolveAppAssetPath(apkCandidate);
      if (!SAFE_APK_REGEX.test(apkCandidate) || !apkPath || !fs.existsSync(apkPath)) {
        res.status(400).json({error: 'Uploaded APK reference is invalid.'});
        return;
      }
      apkStoredName = apkCandidate;
      apkFileName =
        typeof obj.apkFileName === 'string' && obj.apkFileName.trim()
          ? obj.apkFileName.trim().slice(0, 120)
          : `${name}.apk`;
      apkSizeBytes = fs.statSync(apkPath).size;
    }

    const store = ensureStore();
    const now = new Date().toISOString();
    const newApp: StoredAppEntry = {
      id: crypto.randomUUID(),
      name,
      version,
      description,
      iconStoredName: iconCandidate,
      screenshotStoredNames,
      apkStoredName,
      apkFileName,
      apkSizeBytes,
      status,
      createdAt: now,
      updatedAt: now,
    };

    store.apps.unshift(newApp);
    saveStore(store);

    res.status(201).json({app: toPublicAppEntry(newApp)});
  });

  app.put('/api/admin/apps/:id', requireAdmin, (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({error: 'App ID is required.'});
      return;
    }
    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({error: 'Invalid app payload.'});
      return;
    }

    const store = ensureStore();
    const idx = store.apps.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({error: 'Application not found.'});
      return;
    }

    const existing = store.apps[idx];
    const obj = req.body as Record<string, unknown>;
    const name = typeof obj.name === 'string' ? obj.name.trim() : '';
    const version =
      typeof obj.version === 'string' && obj.version.trim()
        ? obj.version.trim().slice(0, 40)
        : existing.version || '1.0.0';
    const description =
      typeof obj.description === 'string' ? obj.description.trim() : '';
    const status =
      typeof obj.status === 'string'
        ? (obj.status.trim() as AppStatus)
        : existing.status;

    if (name.length < 2 || name.length > 120) {
      res
        .status(400)
        .json({error: 'App name must be between 2 and 120 characters.'});
      return;
    }
    if (description.length < 10 || description.length > 8000) {
      res
        .status(400)
        .json({error: 'Description must be between 10 and 8000 characters.'});
      return;
    }
    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({error: 'Invalid visibility status selected.'});
      return;
    }

    const iconCandidate =
      obj.iconStoredName !== undefined
        ? extractStoredAssetNameFromInput(obj.iconStoredName)
        : existing.iconStoredName;
    if (
      iconCandidate &&
      (!SAFE_APP_IMAGE_REGEX.test(iconCandidate) ||
        !fs.existsSync(resolveAppAssetPath(iconCandidate) ?? ''))
    ) {
      res.status(400).json({error: 'Uploaded app icon reference is invalid.'});
      return;
    }

    let screenshotStoredNames = existing.screenshotStoredNames;
    if (obj.screenshotStoredNames !== undefined) {
      if (!Array.isArray(obj.screenshotStoredNames) || obj.screenshotStoredNames.length > 8) {
        res.status(400).json({error: 'Maximum 8 screenshots allowed per app.'});
        return;
      }
      screenshotStoredNames = [];
      for (const s of obj.screenshotStoredNames) {
        const candidate = extractStoredAssetNameFromInput(s);
        if (
          !candidate ||
          !SAFE_APP_IMAGE_REGEX.test(candidate) ||
          !fs.existsSync(resolveAppAssetPath(candidate) ?? '')
        ) {
          res.status(400).json({error: 'One or more screenshot references are invalid.'});
          return;
        }
        screenshotStoredNames.push(candidate);
      }
    }

    let apkStoredName = existing.apkStoredName;
    let apkFileName = existing.apkFileName;
    let apkSizeBytes = existing.apkSizeBytes;
    if (obj.apkStoredName !== undefined) {
      const apkCandidate = extractStoredAssetNameFromInput(obj.apkStoredName);
      if (!apkCandidate) {
        apkStoredName = '';
        apkFileName = '';
        apkSizeBytes = 0;
      } else {
        const apkPath = resolveAppAssetPath(apkCandidate);
        if (!SAFE_APK_REGEX.test(apkCandidate) || !apkPath || !fs.existsSync(apkPath)) {
          res.status(400).json({error: 'Uploaded APK reference is invalid.'});
          return;
        }
        apkStoredName = apkCandidate;
        apkFileName =
          typeof obj.apkFileName === 'string' && obj.apkFileName.trim()
            ? obj.apkFileName.trim().slice(0, 120)
            : `${name}.apk`;
        apkSizeBytes = fs.statSync(apkPath).size;
      }
    }

    const oldFiles = [
      existing.iconStoredName,
      existing.apkStoredName,
      ...existing.screenshotStoredNames,
    ];

    const updated: StoredAppEntry = {
      ...existing,
      name,
      version,
      description,
      iconStoredName: iconCandidate,
      screenshotStoredNames,
      apkStoredName,
      apkFileName,
      apkSizeBytes,
      status,
      updatedAt: new Date().toISOString(),
    };
    store.apps[idx] = updated;
    saveStore(store);
    cleanupUnusedAppFiles(store, oldFiles);

    res.json({app: toPublicAppEntry(updated)});
  });

  app.delete(
    '/api/admin/apps/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!id) {
        res.status(400).json({error: 'App ID is required.'});
        return;
      }
      const store = ensureStore();
      const target = store.apps.find((item) => item.id === id);
      if (!target) {
        res.status(404).json({error: 'Application not found.'});
        return;
      }
      const oldFiles = [
        target.iconStoredName,
        target.apkStoredName,
        ...target.screenshotStoredNames,
      ];
      store.apps = store.apps.filter((item) => item.id !== id);
      saveStore(store);
      cleanupUnusedAppFiles(store, oldFiles);
      res.json({deleted: true});
    },
  );

  // Vite middleware in development, static dist in production (when built)
  const distDir = isCompiledBundle ? __dirname : path.resolve(__dirname, 'dist');
  const distIndex = path.resolve(distDir, 'index.html');
  const useStaticDist =
    (isCompiledBundle || process.env.NODE_ENV === 'production') &&
    fs.existsSync(distIndex);

  if (!useStaticDist) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.set('trust proxy', 1);
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  ensureStore();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Adambridge server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

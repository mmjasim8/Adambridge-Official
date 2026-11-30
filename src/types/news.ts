export type NewsCategory = 'Company' | 'Brand' | 'Product' | 'Press';
export type NewsStatus = 'published' | 'draft';

export interface NewsArticle {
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

export type JobStatus = 'published' | 'draft';
export type EmploymentType = 'Full-Time' | 'Part-Time' | 'Contract';
export type ApplicationStatus = 'new' | 'reviewed' | 'shortlisted';

export interface JobPosting {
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

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  contactNumber: string;
  email: string;
  notes: string;
  cvFileName?: string;
  status: ApplicationStatus;
  submittedAt: string;
}

export interface AdminStatusResponse {
  configured: boolean;
  envConfigured: boolean;
  claimed: boolean;
}

export type AppStatus = 'published' | 'draft';

export interface AppEntry {
  id: string;
  name: string;
  version: string;
  description: string;
  iconUrl: string;
  screenshots: string[];
  apkFileName: string;
  apkSizeBytes: number;
  hasApk: boolean;
  status: AppStatus;
  createdAt: string;
  updatedAt: string;
}

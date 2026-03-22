// ─────────────────────────────────────────────────────────────────────
// types/index.ts
// Central type definitions. Backend devs: match your API response
// shapes to these types, or update them here first then adjust
// API service functions in /lib/api.ts accordingly.
// ─────────────────────────────────────────────────────────────────────

// ── Auth ──────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar_url?: string;
  level: number;
  xp: number;
  xp_next: number;
  streak: number;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

// ── Resume ─────────────────────────────────────────────────────────────
export interface Resume {
  id: string;
  filename: string;
  uploaded_at: string;
  status: "processing" | "done" | "error";
  score?: number;
}

export interface AnalysisResult {
  resume_id: string;
  overall_score: number;
  ats_score: number;
  keyword_match: number;
  experience_score: number;
  formatting_score: number;
  strengths: string[];
  weaknesses: string[];
  keywords: { keyword: string; yours: number; needed: number }[];
  score_breakdown: { label: string; value: number; color: string }[];
}

// ── Jobs ───────────────────────────────────────────────────────────────
export interface Job {
  id: string;
  title: string;
  company: string;
  company_logo?: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  level: "Entry" | "Mid" | "Senior" | "Lead";
  salary_range: string;
  match_score: number;
  tags: string[];
  description: string;
  posted_at: string;
  fit_breakdown: { label: string; value: number }[];
}

// ── Insights ───────────────────────────────────────────────────────────
export interface Trait {
  name: string;
  value: number;
  description: string;
  icon: string;
  color: string;
}

export interface InsightsData {
  traits: Trait[];
  radar: { trait: string; you: number; industry: number }[];
  benchmark: { name: string; you: number; top10: number }[];
  growth: { month: string; technical: number; soft_skills: number }[];
}

// ── Skills ─────────────────────────────────────────────────────────────
export interface SkillGap {
  strong: string[];
  weak: string[];
  missing: string[];
  proficiency: { name: string; value: number; color: string }[];
}

// ── Dashboard ──────────────────────────────────────────────────────────
export interface DashboardStats {
  match_score: number;
  applications: number;
  ats_score: number;
  career_xp: number;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  type: "analysis" | "application" | "skill" | "score" | "view";
}

// ── Builder ────────────────────────────────────────────────────────────
export interface ResumeBuilderData {
  full_name: string;
  job_title: string;
  email: string;
  phone: string;
  linkedin: string;
  website: string;
  summary: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    location: string;
    start: string;
    end: string;
    bullets: string[];
  }[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
}

// ── API generic wrapper ────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// ─────────────────────────────────────────────────────────────────────
// lib/api.ts
// Central API service layer. Every single backend call lives here.
//
// BACKEND DEVS: This is your integration point.
// 1. Set NEXT_PUBLIC_API_URL in .env.local
// 2. Each function maps to one endpoint — update paths as needed
// 3. Response shapes are typed in /types/index.ts
// 4. Add auth headers here once your auth is ready
// ─────────────────────────────────────────────────────────────────────

import axios, { AxiosInstance, AxiosError } from "axios";
import type {
  AuthResponse,
  User,
  Resume,
  AnalysisResult,
  Job,
  InsightsData,
  SkillGap,
  DashboardStats,
  ActivityItem,
  ResumeBuilderData,
  PaginatedResponse,
  ApiResponse,
} from "@/types";

// ── Axios instance ─────────────────────────────────────────────────────
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 30_000,
});

// ── Auth token injection ───────────────────────────────────────────────
// Automatically attaches JWT from localStorage on every request.
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("hs_access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response error normaliser ──────────────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    if (err.response?.status === 401) {
      // Token expired — clear storage and redirect to login
      if (typeof window !== "undefined") {
        localStorage.removeItem("hs_access_token");
        localStorage.removeItem("hs_user");
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

// ═══════════════════════════════════════════════════════════════════════
// AUTH ENDPOINTS
// POST /auth/login         → AuthResponse
// POST /auth/signup        → AuthResponse
// POST /auth/logout        → void
// POST /auth/refresh       → { access_token: string }
// GET  /auth/me            → User
// ═══════════════════════════════════════════════════════════════════════
export const authApi = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>("/auth/login", { email, password }).then((r) => r.data),

  signup: (data: { first_name: string; last_name: string; email: string; password: string; role: string }) =>
    api.post<AuthResponse>("/auth/signup", data).then((r) => r.data),

  logout: () =>
    api.post("/auth/logout").then((r) => r.data),

  me: () =>
    api.get<ApiResponse<User>>("/auth/me").then((r) => r.data.data),

  refreshToken: (refresh_token: string) =>
    api.post<{ access_token: string }>("/auth/refresh", { refresh_token }).then((r) => r.data),
};

// ═══════════════════════════════════════════════════════════════════════
// RESUME ENDPOINTS
// POST /resume/upload      → Resume  (multipart/form-data)
// GET  /resume/list        → Resume[]
// DELETE /resume/:id       → void
// ═══════════════════════════════════════════════════════════════════════
export const resumeApi = {
  upload: (file: File, onProgress?: (pct: number) => void) => {
    const form = new FormData();
    form.append("file", file);
    return api.post<ApiResponse<Resume>>("/resume/upload", form, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (e) => {
        if (onProgress && e.total) onProgress(Math.round((e.loaded * 100) / e.total));
      },
    }).then((r) => r.data.data);
  },

  list: () =>
    api.get<ApiResponse<Resume[]>>("/resume/list").then((r) => r.data.data),

  delete: (id: string) =>
    api.delete(`/resume/${id}`).then((r) => r.data),
};

// ═══════════════════════════════════════════════════════════════════════
// ANALYSIS ENDPOINTS
// GET  /analysis/:resume_id          → AnalysisResult
// POST /analysis/:resume_id/refresh  → AnalysisResult (re-run)
// ═══════════════════════════════════════════════════════════════════════
export const analysisApi = {
  get: (resumeId: string) =>
    api.get<ApiResponse<AnalysisResult>>(`/analysis/${resumeId}`).then((r) => r.data.data),

  refresh: (resumeId: string) =>
    api.post<ApiResponse<AnalysisResult>>(`/analysis/${resumeId}/refresh`).then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// JOBS ENDPOINTS
// GET  /jobs               → PaginatedResponse<Job>
//   Query params: page, per_page, location, level, type, q (search)
// GET  /jobs/:id           → Job
// POST /jobs/:id/apply     → { applied: boolean }
// POST /jobs/:id/save      → { saved: boolean }
// ═══════════════════════════════════════════════════════════════════════
export const jobsApi = {
  list: (params?: {
    page?: number;
    per_page?: number;
    location?: string;
    level?: string;
    type?: string;
    q?: string;
  }) =>
    api.get<PaginatedResponse<Job>>("/jobs", { params }).then((r) => r.data),

  get: (id: string) =>
    api.get<ApiResponse<Job>>(`/jobs/${id}`).then((r) => r.data.data),

  apply: (id: string) =>
    api.post<ApiResponse<{ applied: boolean }>>(`/jobs/${id}/apply`).then((r) => r.data.data),

  save: (id: string) =>
    api.post<ApiResponse<{ saved: boolean }>>(`/jobs/${id}/save`).then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// INSIGHTS ENDPOINTS
// GET /insights            → InsightsData
// ═══════════════════════════════════════════════════════════════════════
export const insightsApi = {
  get: () =>
    api.get<ApiResponse<InsightsData>>("/insights").then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// SKILLS ENDPOINTS
// GET /skills/gap          → SkillGap
//   Query params: target_role (optional)
// ═══════════════════════════════════════════════════════════════════════
export const skillsApi = {
  gap: (target_role?: string) =>
    api.get<ApiResponse<SkillGap>>("/skills/gap", { params: { target_role } }).then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// DASHBOARD ENDPOINTS
// GET /dashboard/stats     → DashboardStats
// GET /dashboard/activity  → ActivityItem[]
// GET /dashboard/top-roles → Job[]  (top 4 matched)
// ═══════════════════════════════════════════════════════════════════════
export const dashboardApi = {
  stats: () =>
    api.get<ApiResponse<DashboardStats>>("/dashboard/stats").then((r) => r.data.data),

  activity: () =>
    api.get<ApiResponse<ActivityItem[]>>("/dashboard/activity").then((r) => r.data.data),

  topRoles: () =>
    api.get<ApiResponse<Job[]>>("/dashboard/top-roles").then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// RESUME BUILDER ENDPOINTS
// POST /builder/generate   → { resume_url: string }  (PDF link)
// POST /builder/save       → { saved: boolean }
// GET  /builder/draft      → ResumeBuilderData
// ═══════════════════════════════════════════════════════════════════════
export const builderApi = {
  generate: (data: ResumeBuilderData) =>
    api.post<ApiResponse<{ resume_url: string; ats_score: number }>>("/builder/generate", data).then((r) => r.data.data),

  save: (data: ResumeBuilderData) =>
    api.post<ApiResponse<{ saved: boolean }>>("/builder/save", data).then((r) => r.data.data),

  getDraft: () =>
    api.get<ApiResponse<ResumeBuilderData>>("/builder/draft").then((r) => r.data.data),
};

// ═══════════════════════════════════════════════════════════════════════
// PROFILE ENDPOINTS
// GET  /profile            → User
// PUT  /profile            → User
// GET  /profile/achievements → Achievement[]
// ═══════════════════════════════════════════════════════════════════════
export const profileApi = {
  get: () =>
    api.get<ApiResponse<User>>("/profile").then((r) => r.data.data),

  update: (data: Partial<User>) =>
    api.put<ApiResponse<User>>("/profile", data).then((r) => r.data.data),
};

export default api;

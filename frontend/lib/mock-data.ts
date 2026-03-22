// ─────────────────────────────────────────────────────────────────────
// lib/mock-data.ts
// Mock data used during development when USE_MOCK=true in .env.local.
// Backend devs: this is the shape your API should return.
// Replace these with real API calls in /lib/api.ts when ready.
// ─────────────────────────────────────────────────────────────────────

import type {
  User, AnalysisResult, Job, InsightsData,
  SkillGap, DashboardStats, ActivityItem
} from "@/types";

export const MOCK_USER: User = {
  id: "usr_001",
  name: "Alex Johnson",
  email: "alex@email.com",
  role: "Software Engineer",
  level: 8,
  xp: 2450,
  xp_next: 3000,
  streak: 14,
  created_at: "2025-01-01T00:00:00Z",
};

export const MOCK_STATS: DashboardStats = {
  match_score: 87,
  applications: 12,
  ats_score: 94,
  career_xp: 2450,
};

export const MOCK_ACTIVITY: ActivityItem[] = [
  { id:"1", text:"Resume analyzed for Google SWE role", time:"2025-06-10T08:30:00Z", type:"analysis" },
  { id:"2", text:"Applied to Stripe — Senior Engineer", time:"2025-06-10T07:15:00Z", type:"application" },
  { id:"3", text:"Skill gap identified: Kubernetes", time:"2025-06-09T18:00:00Z", type:"skill" },
  { id:"4", text:"Resume score improved to 87%", time:"2025-06-09T10:00:00Z", type:"score" },
  { id:"5", text:"Viewed Figma — Product Designer role", time:"2025-06-08T14:30:00Z", type:"view" },
];

export const MOCK_ANALYSIS: AnalysisResult = {
  resume_id: "rsm_001",
  overall_score: 87,
  ats_score: 94,
  keyword_match: 78,
  experience_score: 85,
  formatting_score: 88,
  strengths: [
    "5+ years of relevant full-stack development experience",
    "Strong proficiency in React ecosystem and TypeScript",
    "Quantified achievements — 40% latency reduction, 2M DAU",
    "Leadership experience managing team of 4 engineers",
    "Active cloud certifications (AWS Solutions Architect)",
    "GitHub profile with 150+ contributions this year",
    "Relevant CS degree from top-tier university",
  ],
  weaknesses: [
    "Missing Kubernetes / container orchestration experience",
    "No published research papers or technical blog",
    "Mobile development skills not listed (React Native)",
    "Portfolio website link is absent from resume",
  ],
  keywords: [
    { keyword: "React", yours: 95, needed: 100 },
    { keyword: "Python", yours: 70, needed: 85 },
    { keyword: "AWS", yours: 78, needed: 90 },
    { keyword: "Docker", yours: 72, needed: 80 },
    { keyword: "Leadership", yours: 79, needed: 70 },
    { keyword: "TypeScript", yours: 90, needed: 95 },
  ],
  score_breakdown: [
    { label: "Technical Skills", value: 92, color: "#1e3a5f" },
    { label: "Work Experience", value: 85, color: "#10b981" },
    { label: "ATS Compatibility", value: 94, color: "#8b5cf6" },
    { label: "Keywords Match", value: 78, color: "#f59e0b" },
    { label: "Formatting", value: 88, color: "#10b981" },
  ],
};

export const MOCK_JOBS: Job[] = [
  { id:"j1", title:"Senior Frontend Engineer", company:"Stripe", company_logo:"💳", location:"Remote", type:"Full-time", level:"Senior", salary_range:"$180k–220k", match_score:94, tags:["React","TypeScript","GraphQL"], description:"Build the financial infrastructure of the internet. Work on high-impact user-facing products used by millions.", posted_at:"2025-06-08T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:97},{label:"Experience",value:91},{label:"Culture Fit",value:96}] },
  { id:"j2", title:"Software Engineer III", company:"Google", company_logo:"🔍", location:"SF, CA", type:"Full-time", level:"Senior", salary_range:"$200k–240k", match_score:79, tags:["Python","Go","Cloud"], description:"Work on Google-scale distributed systems. Strong CS fundamentals and systems design experience required.", posted_at:"2025-06-07T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:82},{label:"Experience",value:74},{label:"Culture Fit",value:87}] },
  { id:"j3", title:"Full Stack Developer", company:"Notion", company_logo:"📋", location:"Remote", type:"Full-time", level:"Mid", salary_range:"$150k–180k", match_score:87, tags:["React","Node.js","PostgreSQL"], description:"Shape collaborative software used by millions worldwide. Work across the entire stack.", posted_at:"2025-06-06T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:90},{label:"Experience",value:82},{label:"Culture Fit",value:88}] },
  { id:"j4", title:"Backend Engineer", company:"Linear", company_logo:"⚡", location:"SF, CA", type:"Full-time", level:"Senior", salary_range:"$160k–200k", match_score:72, tags:["Node.js","TypeScript","Redis"], description:"Build the backbone of Linear's project management platform. Performance-obsessed team.", posted_at:"2025-06-05T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:75},{label:"Experience",value:68},{label:"Culture Fit",value:79}] },
  { id:"j5", title:"React Developer", company:"Vercel", company_logo:"▲", location:"Remote", type:"Full-time", level:"Mid", salary_range:"$140k–170k", match_score:91, tags:["React","Next.js","CSS"], description:"Improve the developer experience for frontend teams worldwide. Ship fast, ship often.", posted_at:"2025-06-04T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:95},{label:"Experience",value:88},{label:"Culture Fit",value:92}] },
  { id:"j6", title:"Platform Engineer", company:"Figma", company_logo:"🎨", location:"NY, NY", type:"Full-time", level:"Senior", salary_range:"$170k–210k", match_score:65, tags:["Kubernetes","Docker","AWS"], description:"Scale infrastructure powering millions of design workflows.", posted_at:"2025-06-03T00:00:00Z", fit_breakdown:[{label:"Technical Skills",value:68},{label:"Experience",value:62},{label:"Culture Fit",value:70}] },
];

export const MOCK_INSIGHTS: InsightsData = {
  traits: [
    { name:"Confidence", value:82, description:"Strong assertive communication style", icon:"💪", color:"#1e3a5f" },
    { name:"Communication", value:88, description:"Clear structured written expression", icon:"💬", color:"#8b5cf6" },
    { name:"Creativity", value:74, description:"Problem-solving innovation present", icon:"✨", color:"#f59e0b" },
    { name:"Teamwork", value:91, description:"Collaborative mentorship experience", icon:"🤝", color:"#10b981" },
    { name:"Leadership", value:79, description:"Managed and guided teams effectively", icon:"🎯", color:"#ef4444" },
    { name:"Adaptability", value:85, description:"Multiple stacks, diverse project types", icon:"🔄", color:"#06b6d4" },
    { name:"Focus", value:93, description:"Deep expertise in core technologies", icon:"🔭", color:"#8b5cf6" },
    { name:"Drive", value:87, description:"Quantified results and impact metrics", icon:"🚀", color:"#f59e0b" },
  ],
  radar: [
    { trait:"Confid", you:82, industry:78 },
    { trait:"Commun", you:88, industry:80 },
    { trait:"Creati", you:74, industry:72 },
    { trait:"Teamwk", you:91, industry:65 },
    { trait:"Leader", you:79, industry:83 },
    { trait:"Adapt", you:85, industry:88 },
  ],
  benchmark: [
    { name:"Confid", you:82, top10:95 },
    { name:"Commun", you:88, top10:94 },
    { name:"Creati", you:74, top10:92 },
    { name:"Teamwk", you:91, top10:90 },
    { name:"Leader", you:79, top10:96 },
    { name:"Adapt",  you:85, top10:97 },
  ],
  growth: [
    { month:"Jan", technical:60, soft_skills:70 },
    { month:"Feb", technical:65, soft_skills:73 },
    { month:"Mar", technical:70, soft_skills:76 },
    { month:"Apr", technical:73, soft_skills:80 },
    { month:"May", technical:78, soft_skills:82 },
    { month:"Jun", technical:85, soft_skills:86 },
    { month:"Jul", technical:92, soft_skills:91 },
  ],
};

export const MOCK_SKILLS: SkillGap = {
  strong: ["React","TypeScript","Node.js","PostgreSQL","AWS","Docker","REST APIs","Git"],
  weak: ["Kubernetes","GraphQL","Redis","WebSockets"],
  missing: ["React Native","Rust","Machine Learning","Terraform","Go"],
  proficiency: [
    { name:"React", value:95, color:"#1e3a5f" },
    { name:"TypeScript", value:90, color:"#1e3a5f" },
    { name:"Node.js", value:85, color:"#10b981" },
    { name:"AWS", value:78, color:"#10b981" },
    { name:"Docker", value:72, color:"#f59e0b" },
    { name:"GraphQL", value:60, color:"#f59e0b" },
    { name:"Kubernetes", value:35, color:"#ef4444" },
    { name:"Rust", value:20, color:"#ef4444" },
  ],
};

export const MOCK_ACHIEVEMENTS = [
  { id:"a1", icon:"🚀", name:"Quick Starter", desc:"Uploaded your first resume", earned:true },
  { id:"a2", icon:"🎯", name:"Sharp Shooter", desc:"Achieved 87%+ match score", earned:true },
  { id:"a3", icon:"💼", name:"Job Hunter", desc:"Applied to 10+ roles", earned:true },
  { id:"a4", icon:"⭐", name:"Rising Star", desc:"Reached Level 5", earned:true },
  { id:"a5", icon:"📊", name:"Data Driven", desc:"Viewed 5 insights reports", earned:true },
  { id:"a6", icon:"🔧", name:"Skill Master", desc:"Closed 3 skill gaps", earned:true },
  { id:"a7", icon:"🏆", name:"Top Performer", desc:"Score in top 10% nationally", earned:true },
  { id:"a8", icon:"📝", name:"Resume Pro", desc:"Built an ATS-optimized resume", earned:true },
  { id:"a9", icon:"🤝", name:"Networker", desc:"Connect with 5 peers", earned:false },
  { id:"a10",icon:"🎓", name:"Scholar", desc:"Complete 3 courses", earned:false },
  { id:"a11",icon:"💡", name:"Innovator", desc:"Creativity score 90+", earned:false },
  { id:"a12",icon:"🌟", name:"Legend", desc:"Reach Level 20", earned:false },
];

export const ECHO_CITY_URL = "https://web-lac-omega-53.vercel.app/";
export const HISTORY_GAME_URL = "https://alex1426.github.io/History-Game/";
export const GITHUB_URL = "https://github.com/alex1426";
export const LINKEDIN_URL = "https://www.linkedin.com/in/alexander-menendez-52a54a242";
export const EMAIL = "menendezalex803@gmail.com";

export type EventKind = "AI" | "BUILD" | "COMMUNITY" | "HACKATHON" | "WORKSHOP";

export type CommunityEvent = {
  month: string;
  day: string;
  year: string;
  title: string;
  place: string;
  kind: EventKind;
};

export const events: CommunityEvent[] = [
  { month: "DIC", day: "18", year: "2026", title: "ElevenCreative Build Night", place: "Presidente Plaza", kind: "COMMUNITY" },
  { month: "DIC", day: "17", year: "2026", title: "Grok Bot for Business Owners", place: "TECHLAB · San Salvador", kind: "AI" },
  { month: "DIC", day: "10", year: "2026", title: "Supabase Builder Day × Codex Community", place: "Círculo Militar", kind: "BUILD" },
  { month: "NOV", day: "13", year: "2026", title: "Cowork San Salvador", place: "Presidente Plaza", kind: "COMMUNITY" },
  { month: "NOV", day: "06", year: "2026", title: "Devin Cowork San Salvador", place: "Presidente Plaza", kind: "AI" },
  { month: "OCT", day: "30", year: "2026", title: "Cowork San Salvador", place: "Presidente Plaza", kind: "COMMUNITY" },
  { month: "OCT", day: "23", year: "2026", title: "ElevenCreative Workshop", place: "Edificio de Bibliotecas y Laboratorios", kind: "WORKSHOP" },
  { month: "SEP", day: "24", year: "2026", title: "Codex Community Build Meetup", place: "Andián Bistro & Café", kind: "BUILD" },
  { month: "SEP", day: "19", year: "2026", title: "Grok Bot San Salvador Meetup", place: "Biblioteca Nacional · BINAES", kind: "AI" },
  { month: "SEP", day: "18", year: "2026", title: "ElevenCreative Session: San Salvador", place: "Presidente Plaza", kind: "WORKSHOP" },
  { month: "SEP", day: "15", year: "2026", title: "Astra Commons: San Salvador", place: "Presidente Plaza", kind: "COMMUNITY" },
  { month: "AGO", day: "22", year: "2026", title: "Cafe Cursor San Salvador", place: "MOTIVOS", kind: "BUILD" },
  { month: "JUL", day: "10", year: "2026", title: "Code Brew El Salvador", place: "Presidente Plaza", kind: "COMMUNITY" },
  { month: "JUL", day: "04", year: "2026", title: "Cursor Buildathon San Salvador · 24h", place: "Universidad Francisco Gavidia", kind: "HACKATHON" },
  { month: "JUL", day: "02", year: "2026", title: "ElevenCreative Session", place: "San Salvador", kind: "WORKSHOP" },
  { month: "JUN", day: "25", year: "2026", title: "Codex Community Build Meetup", place: "Presidente Plaza", kind: "BUILD" },
  { month: "JUN", day: "13", year: "2026", title: "Claude & Notion MCP for Dummies", place: "San Salvador", kind: "AI" },
  { month: "MAY", day: "30", year: "2026", title: "Codex Community Meetup", place: "La Libertad", kind: "COMMUNITY" },
  { month: "MAY", day: "28", year: "2026", title: "Codex Community Build Meetup", place: "Presidente Plaza", kind: "BUILD" },
  { month: "MAY", day: "21", year: "2026", title: "Cursor Cowork San Salvador", place: "San Salvador", kind: "BUILD" },
  { month: "MAY", day: "20", year: "2026", title: "Cursor Lab · UES", place: "Universidad de El Salvador", kind: "WORKSHOP" },
  { month: "MAY", day: "11", year: "2026", title: "Cursor Lab · ESEN", place: "Escuela Superior de Economía y Negocios", kind: "WORKSHOP" },
  { month: "ABR", day: "25", year: "2026", title: "Zero to Agent: San Salvador", place: "Edificio de Bibliotecas y Laboratorios", kind: "AI" },
  { month: "ABR", day: "14", year: "2026", title: "Cursor Lab · UCA", place: "Universidad Centroamericana", kind: "WORKSHOP" },
  { month: "DIC", day: "13", year: "2025", title: "Cafe Cursor San Salvador", place: "La Biblioteca Café SV", kind: "BUILD" },
  { month: "NOV", day: "22", year: "2025", title: "Supabase Meetup San Salvador", place: "La Biblioteca Café SV", kind: "BUILD" },
  { month: "NOV", day: "08", year: "2025", title: "Café Cursor San Salvador", place: "La Biblioteca Café SV", kind: "BUILD" },
  { month: "NOV", day: "07", year: "2025", title: "Cursor Workshop San Salvador", place: "Universidad de El Salvador", kind: "WORKSHOP" },
  { month: "OCT", day: "10", year: "2025", title: "Cursor Café San Salvador", place: "La Biblioteca Café SV", kind: "COMMUNITY" },
];

export type TechGroupId = "languages" | "frameworks" | "databases" | "tools" | "creative" | "versions";

export type TechGroup = {
  id: TechGroupId;
  items: string[];
};

/** Stack evidenced by Platzi, published work, GitHub, or the JDK TECH role. */
export const techGroups: TechGroup[] = [
  { id: "languages", items: ["JavaScript", "HTML", "CSS", "C#", "SQL"] },
  { id: "frameworks", items: ["Next.js", "React", "ExpressJS", "NestJS", ".NET", "Godot"] },
  { id: "databases", items: ["PostgreSQL", "Supabase"] },
  { id: "tools", items: ["Cursor", "Codex", "Gemini", "Copilot"] },
  { id: "creative", items: ["v0", "Figma", "ElevenLabs"] },
  { id: "versions", items: ["Git", "GitHub"] },
];

export type CourseBadge = {
  issuer: string;
  title: string;
  month: { es: string; en: string };
  year: string;
};

export const courses: CourseBadge[] = [
  { issuer: "PLATZI", title: "Curso de Fundamentos de .NET", month: { es: "MAY", en: "MAY" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Creación de Páginas Web con v0", month: { es: "ABR", en: "APR" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Backend con ExpressJS", month: { es: "ABR", en: "APR" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Backend con NestJS", month: { es: "MAR", en: "MAR" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Supabase Avanzado", month: { es: "MAR", en: "MAR" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Supabase", month: { es: "FEB", en: "FEB" }, year: "2026" },
  { issuer: "PLATZI", title: "Curso de Next.js 14", month: { es: "FEB", en: "FEB" }, year: "2026" },
  { issuer: "NOBLE WORK", title: "React: cero a experto (Hooks y MERN)", month: { es: "JUL", en: "JUL" }, year: "2022" },
  { issuer: "PLATZI", title: "Curso Básico de Programación", month: { es: "MAY", en: "MAY" }, year: "2022" },
  { issuer: "UCA", title: "Programación en Arduino", month: { es: "JUL", en: "JUL" }, year: "2019" },
  { issuer: "UCA", title: "Montaje y mantenimiento de ordenadores", month: { es: "FEB", en: "FEB" }, year: "2019" },
];

import type { ReactNode } from "react";

type IconProps = { name: string };

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="tech-icon" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons: Record<string, ReactNode> = {
  JavaScript: (
    <Svg>
      <rect width="24" height="24" rx="4" fill="currentColor" opacity=".2" />
      <text x="12" y="16.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">
        JS
      </text>
    </Svg>
  ),
  HTML: (
    <Svg>
      <path fill="currentColor" d="M4 3h16l-1.4 16.2L12 21.5 5.4 19.2 4 3zm4.2 5.2h7.6l-.2 2.2H9.6l.2 1.8h5.6l-.4 4.4L12 17.2l-2.6-.7-.2-1.8h2.1l.1.8 1.6.4 1.6-.4.2-2.2H8.8z" />
    </Svg>
  ),
  CSS: (
    <Svg>
      <path fill="currentColor" d="M4 3h16l-1.4 16.2L12 21.5 5.4 19.2 4 3zm4.3 5.2h7.5l-.2 2H9.8l.2 1.9h5.4l-.5 4.5L12 17.2l-2.5-.7-.2-1.7h2l.1.7 1.6.4 1.5-.4.2-2H8.6z" />
    </Svg>
  ),
  "C#": (
    <Svg>
      <path fill="currentColor" d="M12 3a9 9 0 1 0 8.2 12.7h-2.3A7 7 0 1 1 12 5a6.9 6.9 0 0 1 5.2 2.3L15 9.6h6V3.6L18.8 5A9 9 0 0 0 12 3z" />
      <path fill="currentColor" d="M16.6 11.2h1.3v1.3h1.3v1.3h-1.3v1.3h-1.3v-1.3H15.3v-1.3h1.3zm3.2 0h1.3v1.3H22v1.3h-1.3v1.3h-1.3v-1.3h-1.2v-1.3h1.2z" />
    </Svg>
  ),
  SQL: (
    <Svg>
      <ellipse cx="12" cy="7" rx="7" ry="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
    </Svg>
  ),
  "Next.js": (
    <Svg>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="currentColor" d="M9 8h1.6v8H9zm3.2 0 4.8 8h-1.8l-4.8-8z" />
    </Svg>
  ),
  React: (
    <Svg>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.3" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.3" transform="rotate(120 12 12)" />
    </Svg>
  ),
  ExpressJS: (
    <Svg>
      <path fill="currentColor" d="M3 12c0-1.4 2.7-2.5 6-2.5 2 0 3.7.4 4.6 1l-1 1.5c-.7-.4-2-.8-3.6-.8-2.2 0-4 .6-4 1.3s1.8 1.3 4 1.3c2.4 0 4.4-.7 5.5-1.8l.9 1.4C14.1 15.1 11.6 16 9 16c-3.3 0-6-1.1-6-4zm13.2-2.3h1.7l2.6 4.3 2.6-4.3H22l-3.5 5.7V16h-1.7v-2.3z" />
    </Svg>
  ),
  NestJS: (
    <Svg>
      <path fill="currentColor" d="M12 3c3.5 2.2 6.5 4 6.5 8.4 0 4-2.7 7.3-6.5 9.6-3.8-2.3-6.5-5.6-6.5-9.6C5.5 7 8.5 5.2 12 3zm0 3.2c-2.3 1.5-3.8 2.8-3.8 5.2 0 2.6 1.7 4.7 3.8 6.2 2.1-1.5 3.8-3.6 3.8-6.2 0-2.4-1.5-3.7-3.8-5.2z" />
    </Svg>
  ),
  ".NET": (
    <Svg>
      <path fill="currentColor" d="M4 7h3.2l4.4 6.6V7H14v10h-3.1L6.4 10.2V17H4zm12.2 0h2l3.6 10h-2.2l-.6-1.8h-3.6L14.8 17h-2.1zm3.2 6.2-.9-2.8-.9 2.8z" />
    </Svg>
  ),
  Godot: (
    <Svg>
      <rect x="6" y="8" width="12" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10" cy="13" r="1.3" fill="currentColor" />
      <circle cx="14" cy="13" r="1.3" fill="currentColor" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M9 8V6h6v2" />
    </Svg>
  ),
  PostgreSQL: (
    <Svg>
      <path fill="currentColor" d="M12 3c4.4 0 7 2.4 7 6.2 0 5.2-3.5 8.2-7.4 11.2-.4.3-.8.3-1.2 0C6.5 17.4 3 14.4 3 9.2 3 5.4 5.6 3 10 3h2zm-1.6 4.2c-1.7 0-2.6 1-2.6 2.5 0 2 1.4 4.6 4.2 6.6 2.8-2 4.2-4.6 4.2-6.6 0-1.5-.9-2.5-2.6-2.5-.8 0-1.5.3-2 .8-.5-.5-1.2-.8-2-.8z" />
    </Svg>
  ),
  Supabase: (
    <Svg>
      <path fill="currentColor" d="M12.8 2.2 5 14.4h6.2L10 21.8 19 9.4h-6.1z" />
    </Svg>
  ),
  Cursor: (
    <Svg>
      <path fill="currentColor" d="M5 3.5 19 12l-7.2 1.6L9.5 21z" />
    </Svg>
  ),
  Codex: (
    <Svg>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M8 12h8M12 8v8" />
    </Svg>
  ),
  Gemini: (
    <Svg>
      <path fill="currentColor" d="M12 2.5 13.8 10 21.5 12 13.8 14 12 21.5 10.2 14 2.5 12 10.2 10z" />
    </Svg>
  ),
  Copilot: (
    <Svg>
      <path fill="currentColor" d="M8 6.5c1.8 0 3 1.4 3 3.7V12c0 2.6-1.4 4-3.2 4S4.5 14.6 4.5 12V10c0-2.2 1.3-3.5 3.5-3.5zm8 0c2.2 0 3.5 1.3 3.5 3.5v2c0 2.6-1.5 4-3.3 4S13 14.6 13 12v-1.8c0-2.3 1.2-3.7 3-3.7zM12 16.2c.6 1.3 1.7 2.3 3.3 2.6v1.7c-2.2-.3-3.8-1.5-4.5-3.3-.7 1.8-2.3 3-4.5 3.3v-1.7c1.6-.3 2.7-1.3 3.3-2.6z" />
    </Svg>
  ),
  v0: (
    <Svg>
      <path fill="currentColor" d="M4.8 6 12 18.5 7.4 6zm7.4 0L19.2 18.5H8.6L15 6z" />
    </Svg>
  ),
  Figma: (
    <Svg>
      <circle cx="9" cy="6.5" r="3.2" fill="currentColor" />
      <circle cx="15" cy="6.5" r="3.2" fill="currentColor" opacity=".75" />
      <circle cx="9" cy="12" r="3.2" fill="currentColor" opacity=".85" />
      <circle cx="15" cy="12" r="3.2" fill="currentColor" opacity=".65" />
      <circle cx="9" cy="17.5" r="3.2" fill="currentColor" opacity=".55" />
    </Svg>
  ),
  ElevenLabs: (
    <Svg>
      <path fill="currentColor" d="M6 5h3v14H6zm5 3h3v11h-3zm5-3h3v14h-3z" />
    </Svg>
  ),
  Git: (
    <Svg>
      <path fill="currentColor" d="M12.7 2.3a1 1 0 0 0-1.4 0L2.3 11.3a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM12 7.2A1.8 1.8 0 1 1 10.2 9 1.8 1.8 0 0 1 12 7.2zm.9 3.3v3.1a1.8 1.8 0 1 1-1.8 0v-3.1a2.7 2.7 0 1 0 1.8 0z" />
    </Svg>
  ),
  GitHub: (
    <Svg>
      <path fill="currentColor" d="M12 2.2A9.8 9.8 0 0 0 2.2 12.1c0 4.4 2.8 8.1 6.8 9.4.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4-1.3 6.8-5 6.8-9.4A9.8 9.8 0 0 0 12 2.2z" />
    </Svg>
  ),
};

export default function TechIcon({ name }: IconProps) {
  return icons[name] ?? (
    <Svg>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </Svg>
  );
}

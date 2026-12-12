import type { FC } from 'react';

interface IconProps {
  className?: string;
}

export const TechIcon: FC<{ id: string; className?: string }> = ({ id, className = 'w-8 h-8' }) => {
  const IconMap: Record<string, FC<IconProps>> = {
    laravel: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M6.5 8.5L12 5.3l5.5 3.2v6.4L12 18.1l-5.5-3.2V8.5z"
          stroke="#FF2D20"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 14.9L23 11.7l3.5 2v6.4L21 23.3l-5.5-3.2v-3.5"
          stroke="#FF2D20"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M12 11.7v6.4M17.5 8.5L12 11.7 6.5 8.5M23 11.7l-5.5 3.2"
          stroke="#FF2D20"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
    python: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M15.8 4.5c-4.2 0-4 1.8-4 1.8v2.7h4.1v.9H10.1s-4.6-.5-4.6 4.5 3.9 4.7 3.9 4.7h2.3v-2.4s-.1-3.9 3.8-3.9h4.2s3.7.1 3.7-3.6V7.7s.6-3.2-7.6-3.2zm-2 1.9a.9.9 0 110 1.8.9.9 0 010-1.8z"
          fill="#3776AB"
        />
        <path
          d="M16.2 27.5c4.2 0 4-1.8 4-1.8V23h-4.1v-.9h5.8s4.6.5 4.6-4.5-3.9-4.7-3.9-4.7h-2.3v2.4s.1 3.9-3.8 3.9h-4.2s-3.7-.1-3.7 3.6v1.5s-.6 3.2 7.6 3.2zm2-1.9a.9.9 0 110-1.8.9.9 0 010 1.8z"
          fill="#FFD43B"
        />
      </svg>
    ),
    django: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#092E20" stroke="#34D399" strokeWidth="1.4" />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fill="#6EE7B7"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="var(--font-display)"
        >
          dj
        </text>
      </svg>
    ),
    fastapi: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <circle cx="16" cy="16" r="11.5" fill="#059669" />
        <path
          d="M17.2 7.5L10.8 17h4.7l-.7 7.5 6.4-9.5h-4.7l.7-7.5z"
          fill="#FFFFFF"
        />
      </svg>
    ),
    nextjs: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <circle cx="16" cy="16" r="11.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.6" />
        <path d="M12 21V11l9.5 12" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 11v6.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
    nodejs: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M16 4.2l10.2 5.9v11.8L16 27.8 5.8 21.9V10.1L16 4.2z"
          stroke="#68A063"
          strokeWidth="1.9"
          fill="#68A063"
          fillOpacity="0.16"
          strokeLinejoin="round"
        />
        <text
          x="16"
          y="18.6"
          textAnchor="middle"
          fill="#86EFAC"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          JS
        </text>
      </svg>
    ),
    php: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <ellipse cx="16" cy="16" rx="13" ry="8" fill="#777BB4" />
        <text
          x="16"
          y="18.8"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="var(--font-sans)"
        >
          php
        </text>
      </svg>
    ),
    react: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke="#61DAFB" strokeWidth="1.7" />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke="#61DAFB" strokeWidth="1.7" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke="#61DAFB" strokeWidth="1.7" transform="rotate(120 16 16)" />
      </svg>
    ),
    javascript: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="5" fill="#F7DF1E" />
        <text
          x="19.5"
          y="23.5"
          textAnchor="middle"
          fill="#111827"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          JS
        </text>
      </svg>
    ),
    wordpress: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <circle cx="16" cy="16" r="11.5" stroke="#38BDF8" strokeWidth="1.8" fill="#0EA5E9" fillOpacity="0.14" />
        <path
          d="M9.4 12.2l4.4 11.4 3.1-8 3.1 8 4.2-11.4"
          stroke="#7DD3FC"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    mysql: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M7 21.5c3.5-6.2 7.4-10.4 13.8-11.6 1.8-.3 3.4.3 4.2 1.4-.9.4-1.6 1-2.2 1.8.8 1 .7 2.4-.5 3.6-1.8 1.8-4.7 2.7-7.8 2.8-1.4 0-2.6.8-3.8 2"
          stroke="#38BDF8"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="21.2" cy="12.6" r="1" fill="#7DD3FC" />
      </svg>
    ),
    tailwind: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M9.5 14c1.3-3.3 3.7-5 7.2-5 4.8 0 5.4 3.6 7.8 4.2 1.6.4 3-.2 4.2-1.8-1.3 3.3-3.7 5-7.2 5-4.8 0-5.4-3.6-7.8-4.2-1.6-.4-3 .2-4.2 1.8z"
          fill="#38BDF8"
        />
        <path
          d="M3.3 21.2c1.3-3.3 3.7-5 7.2-5 4.8 0 5.4 3.6 7.8 4.2 1.6.4 3-.2 4.2-1.8-1.3 3.3-3.7 5-7.2 5-4.8 0-5.4-3.6-7.8-4.2-1.6-.4-3 .2-4.2 1.8z"
          fill="#38BDF8"
        />
      </svg>
    ),
    cloudflare: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <path
          d="M22.8 22H9.2a4.6 4.6 0 01-.5-9.17 6.6 6.6 0 0112.73-1.4A4.9 4.9 0 0122.8 22z"
          fill="#F6821F"
        />
        <path
          d="M23.2 22h3.1a2.7 2.7 0 00.2-5.38 3.6 3.6 0 00-4.9-2.8"
          fill="#FB923C"
        />
      </svg>
    ),
    vps: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <rect x="5" y="5.5" width="22" height="5.5" rx="2" fill="#3B82F6" />
        <rect x="5" y="13.2" width="22" height="5.5" rx="2" fill="#2563EB" />
        <rect x="5" y="20.9" width="22" height="5.5" rx="2" fill="#1D4ED8" />
        <circle cx="9" cy="8.25" r="1" fill="#BAE6FD" />
        <circle cx="9" cy="15.95" r="1" fill="#BAE6FD" />
        <circle cx="9" cy="23.65" r="1" fill="#BAE6FD" />
        <path d="M18 8.25h5M18 15.95h5M18 23.65h5" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    git: ({ className: c }) => (
      <svg viewBox="0 0 32 32" fill="none" className={c} aria-hidden="true">
        <rect
          x="16"
          y="4.2"
          width="16.6"
          height="16.6"
          rx="3.2"
          transform="rotate(45 16 4.2)"
          fill="#F05032"
        />
        <circle cx="16" cy="12" r="1.8" fill="#FFFFFF" />
        <circle cx="16" cy="20" r="1.8" fill="#FFFFFF" />
        <circle cx="20.4" cy="16" r="1.8" fill="#FFFFFF" />
        <path d="M16 13.8v4.4M16.9 12.9l2.4 2.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  };

  const Component = IconMap[id] ?? IconMap.vps;
  return <Component className={className} />;
};

import React from 'react';
import { Code2 } from 'lucide-react';

export default function SkillIcon({ skillId, className = 'h-6 w-6' }) {
  switch (skillId) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M17 8h1a3 3 0 1 1 0 6h-1" />
          <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
          <path d="M7 2c0 1.5 1.5 2 1.5 3.5" />
          <path d="M11 2c0 1.5 1.5 2 1.5 3.5" />
          <path d="M4 21h13" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1H6.5C4.2 10 3 11.5 3 14.5S4.2 19 6.5 19H8v-2.5c0-2 1.5-3.5 3.5-3.5h4.2c1.5 0 2.8-1.2 2.8-2.8V6.5C18.5 4.2 16 3 12 3Z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.5V15h-5v-1h6c2.3 0 3.5-1.5 3.5-4.5S19.8 5 17.5 5H16v2.5c0 2-1.5 3.5-3.5 3.5H8.3C6.8 11 5.5 12.2 5.5 13.8v3.7C5.5 19.8 8 21 12 21Z" />
          <circle cx="9.5" cy="6" r="0.75" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="18" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5.5a1.5 1.5 0 0 1-3 0" />
          <path d="M17 11.2a1.7 1.7 0 0 0-3-.2c-.4.6-.2 1.4.5 1.7l1.8.8c.7.3 1 1.1.7 1.8-.3.7-1.1 1-1.9.9-.8-.1-1.4-.5-1.7-1.1" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M16 7.5H8.5l.5 4h6.5l-.5 4-3 .9-3-.9-.2-1.8" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M8.5 7.5h7l-.4 4H9.2l-.2 2.2 3 .9 3-.9.2-1.7" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'spring-boot':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 8v4" />
          <path d="M9.5 9.8a4 4 0 1 0 5 0" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5C8.5 6.5 7 10 7 13.5c0 3.1 2.2 5.4 5 6.3 2.8-.9 5-3.2 5-6.3 0-3.5-1.5-7-5-11Z" />
          <path d="M12 8v13.5" />
        </svg>
      );
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}

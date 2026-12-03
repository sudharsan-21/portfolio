import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-navy-950">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {profileData.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            title="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

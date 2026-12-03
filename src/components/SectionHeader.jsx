import React from 'react';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 sm:mb-12">
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-blue-600 sm:text-sm dark:text-blue-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {subtitle}
        </p>
      )}
      <div className="mt-4 h-px w-full bg-slate-200 dark:bg-slate-800/80" />
    </div>
  );
}

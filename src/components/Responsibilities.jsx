import React from 'react';
import { Calendar, Languages as LanguagesIcon, Users } from 'lucide-react';
import { responsibilitiesList } from '../data/responsibilities';
import { profileData } from '../data/profile';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Responsibilities() {
  return (
    <section
      id="responsibilities"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader eyebrow="Leadership & Communication" title="Positions of Responsibility" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {responsibilitiesList.map((item) => (
              <article key={item.id} className="surface-card surface-card-hover p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 sm:text-sm dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{item.year}</span>
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                  {item.context}
                </p>
              </article>
            ))}
          </div>

          {/* Languages Subsection */}
          <div className="mt-12">
            <h3 className="mb-4 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Languages
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {profileData.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="surface-card flex items-center justify-between px-6 py-5 sm:px-7"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <LanguagesIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {lang.name}
                    </span>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

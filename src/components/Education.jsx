import React from 'react';
import { Calendar, GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader eyebrow="Academic Background" title="Education" />

          <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-slate-200 sm:pl-9 sm:before:left-[11px] dark:before:bg-slate-800">
            {educationList.map((item, index) => (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-9 sm:h-6 sm:w-6 ${
                    index === 0
                      ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                      : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400'
                  }`}
                >
                  <GraduationCap className="h-3 w-3" />
                </span>

                <article className="surface-card surface-card-hover p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                        {item.institution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0 sm:justify-end">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-600 sm:text-sm dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                      <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-medium text-blue-700 sm:text-sm dark:text-blue-300">
                        {item.result}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

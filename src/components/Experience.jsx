import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { experienceList } from '../data/experience';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader eyebrow="Industry Exposure" title="Internship Experience" />

          <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-slate-200 sm:pl-9 sm:before:left-[11px] dark:before:bg-slate-800">
            {experienceList.map((item, index) => (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-9 sm:h-6 sm:w-6 ${
                    index === 0
                      ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                      : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400'
                  }`}
                >
                  <Briefcase className="h-3 w-3" />
                </span>

                <article className="surface-card surface-card-hover p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
                        {item.role}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-blue-600 sm:text-base dark:text-blue-400">
                        {item.company}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-600 sm:shrink-0 sm:text-sm dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-600 sm:text-base dark:border-slate-800/80 dark:text-slate-300">
                    {item.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

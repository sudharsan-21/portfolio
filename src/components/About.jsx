import React from 'react';
import { Building2, GraduationCap, MapPin } from 'lucide-react';
import { profileData } from '../data/profile';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <SectionHeader eyebrow="Overview" title="About Me" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="surface-card p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <div className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {profileData.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="surface-card flex flex-col justify-between gap-5 p-6 sm:p-8 lg:col-span-4 lg:p-9">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Degree
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                      {profileData.degree} – {profileData.major}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Institution
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                      {profileData.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

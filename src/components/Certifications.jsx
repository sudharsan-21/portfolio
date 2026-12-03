import React, { useMemo, useState } from 'react';
import { Award, Building2, Calendar, ExternalLink } from 'lucide-react';
import { certificationCategories, certificationsList } from '../data/certifications';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Certifications({ assetAvailability }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCertifications = useMemo(() => {
    if (selectedCategory === 'All') {
      return certificationsList;
    }
    return certificationsList.filter((cert) => cert.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <section
      id="certifications"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader
            eyebrow="Credentials"
            title="Certifications"
            subtitle="Verified courses, job simulations, and technical certifications."
          />

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="mb-8 flex flex-wrap gap-2.5"
          >
            {certificationCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Certification Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCertifications.map((cert) => {
              const certificatePath = `/certificates/${cert.fileName}`;
              const isFileAvailable = Boolean(assetAvailability[certificatePath]);

              return (
                <article
                  key={cert.id}
                  className="surface-card surface-card-hover flex flex-col justify-between gap-5 p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300">
                        <Calendar className="h-3 w-3 text-slate-400" aria-hidden="true" />
                        <span>{cert.date}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-snug text-slate-900 sm:text-lg dark:text-slate-100">
                      {cert.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-blue-600 sm:text-base dark:text-blue-400">
                      <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cert.organization}</span>
                    </p>

                    {cert.credentialNote && (
                      <p className="mt-2.5 inline-block rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-300">
                        {cert.credentialNote}
                      </p>
                    )}
                  </div>

                  {isFileAvailable && (
                    <div className="border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      <a
                        href={certificatePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/50 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

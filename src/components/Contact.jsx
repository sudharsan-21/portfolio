import React from 'react';
import { ArrowUpRight, Download, Mail, MapPin, User } from 'lucide-react';
import { profileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Contact({ resumeAvailable }) {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader
            eyebrow="Get in Touch"
            title="Contact"
            subtitle="Open to software development internships, campus placement opportunities, and full-stack engineering roles."
          />

          <div className="surface-card grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Name
                  </p>
                  <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {profileData.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {profileData.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {resumeAvailable && (
                <a
                  href={profileData.resumePath}
                  download="Sudharsan_S_M_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

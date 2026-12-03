import React, { useState } from 'react';
import { ArrowRight, Download, GraduationCap, MapPin, User } from 'lucide-react';
import { profileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Hero({ resumeAvailable }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="scroll-mt-16 border-b border-slate-200/80 py-16 sm:py-24 lg:py-28 dark:border-slate-800/70"
    >
      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Introduction */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-700 sm:text-sm dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{profileData.degree}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.08] dark:text-white">
            {profileData.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-blue-600 sm:text-2xl dark:text-blue-400">
            {profileData.major}
          </p>

          <p className="mt-2 flex items-center gap-2 text-base font-medium text-slate-600 sm:text-lg dark:text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <span>{profileData.institution}</span>
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {profileData.heroSummary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:text-base dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-navy-950"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {resumeAvailable && (
              <a
                href={profileData.resumePath}
                download="Sudharsan_S_M_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:text-base dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-blue-400 dark:focus-visible:ring-offset-navy-950"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            )}
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-3">
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sudharsan S M LinkedIn Profile"
              title="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>

            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sudharsan S M GitHub Profile"
              title="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Profile Photo */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[340px] sm:max-w-[380px] xl:max-w-[420px]">
            <div className="surface-card overflow-hidden p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-navy-800">
                {!imageError ? (
                  <img
                    src={profileData.profileImagePath}
                    alt={`${profileData.name} profile photograph`}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-300 bg-white dark:border-slate-700 dark:bg-navy-900">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-wider uppercase">
                      {profileData.name}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-1.5 py-1">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {profileData.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    B.E. CSE · 2024–2028
                  </p>
                </div>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-slate-700/80 dark:bg-navy-800 dark:text-slate-300">
                  Coimbatore
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

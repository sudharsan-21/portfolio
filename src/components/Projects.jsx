import React from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { allProjectsGithubUrl, projectsList } from '../data/projects';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader eyebrow="Repositories" title="Projects" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectsList.map((project) => (
              <article
                key={project.id}
                className="surface-card surface-card-hover flex flex-col justify-between gap-6 p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold leading-snug text-slate-900 sm:text-lg dark:text-slate-100">
                    {project.title}
                  </h3>
                </div>

                <div className="border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/50 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="py-2 text-center font-mono text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                      GitHub repository link currently unavailable
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={allProjectsGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:border dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-blue-600"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View All Projects on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

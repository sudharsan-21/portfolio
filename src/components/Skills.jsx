import React from 'react';
import { Code2, Database, Layout, Server } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import SkillIcon from './SkillIcon';

const categoryIcons = {
  'programming-languages': Code2,
  'frontend-development': Layout,
  'backend-development': Server,
  databases: Database,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeader
            eyebrow="Capabilities"
            title="Technical Skills"
            subtitle="Core languages, frameworks, and database technologies I work with."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {skillCategories.map((category) => {
              const CategoryIcon = categoryIcons[category.id] || Code2;
              return (
                <div key={category.id} className="surface-card surface-card-hover p-6 sm:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {category.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center gap-3.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-navy-950/70 dark:hover:border-blue-500/40"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-blue-600 shadow-sm dark:bg-navy-900 dark:text-blue-400">
                          <SkillIcon skillId={skill.id} className="h-5 w-5" />
                        </span>
                        <span className="text-sm font-medium text-slate-800 sm:text-base dark:text-slate-200">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

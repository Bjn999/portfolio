import React from 'react'
import defaultSkills from '../data/skills'

export default function Skills({ skills = [] }) {
  const items = skills.length ? skills : defaultSkills
  return (
    <section id="skills" className="scroll-mt-24 space-y-8 animate-fade-in">
      <div className="space-y-3">
        <p className="text-accent font-semibold uppercase tracking-[0.3em]">Skills</p>
        <h2 className="text-3xl font-bold">My Skills</h2>
        <p className="max-w-3xl text-slate-600 dark:text-slate-300">
          These are the core technologies I use to deliver reliable web and mobile solutions.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {items.map((skill) => (
          <div key={skill.id || skill.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-cyan-200 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{skill.name}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {skill.percent ? `${skill.percent}%` : skill.level}
                </span>
              </div>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-6">{skill.description}</p>
              <div className="mt-5 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-cyan-500 transition-all" style={{ width: skill.percent + '%' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

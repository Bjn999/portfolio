import React from 'react'

export default function WorkCard({ work }) {
  return (
    <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-cyan-200/20 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        {work.image_path ? (
          <div className="flex-shrink-0 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800 md:w-40 md:h-40 w-full aspect-square">
            <img src={work.image_path} alt={work.title} className="h-full w-full object-cover" />
          </div>
        ) : null}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{work.title}</h3>
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm leading-7">{work.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(work.tags || []).map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {tag}
              </span>
            ))}
          </div>
          <a className="mt-6 inline-flex items-center text-cyan-600 dark:text-cyan-300 font-semibold transition group-hover:text-cyan-700" href={work.link || '#'}>
            View work →
          </a>
        </div>
      </div>
    </article>
  )
}

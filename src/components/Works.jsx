import React from 'react'
import defaultWorks from '../data/works'
import WorkCard from './WorkCard'

export default function Works({ works = [] }) {
  const items = works.length ? works : defaultWorks
  return (
    <section id="works" className="scroll-mt-24 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-3">
        <p className="text-accent font-semibold uppercase tracking-[0.3em]">Works</p>
        <h2 className="text-3xl font-bold">My Works</h2>
        <p className="max-w-3xl text-slate-600 dark:text-slate-300">
          Here is my featured work that demonstrates backend logic, database work, and a user-friendly interface.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((p) => (
          <WorkCard key={p.id || p.title} work={p} />
        ))}
      </div>
    </section>
  )
}

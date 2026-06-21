import React from 'react'

export default function About({ content = {} }) {
  const aboutDescription = content.about_description || "I'm Ali Ahmed Bajhnoon, a web developer who builds clean, maintainable applications and delivers strong backend support for modern business requirements."
  const focusDescription = content.focus_description || 'Full-stack web development with strong backend integration\nDatabase-driven applications and efficient data handling\nMobile experiences with Flutter and cross-platform tools'
  const focusItems = focusDescription.split(/\r?\n/).filter(Boolean)

  return (
    <section id="about" className="scroll-mt-24 space-y-6 animate-fade-in">
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] items-start">
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/60 dark:bg-slate-900 dark:shadow-black/10">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 leading-8">
            {aboutDescription}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-8 shadow-sm dark:border-slate-700/80 dark:bg-slate-950">
          <h3 className="text-xl font-semibold mb-3">My focus</h3>
          <ul className="space-y-3 text-slate-700 dark:text-slate-300">
            {focusItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

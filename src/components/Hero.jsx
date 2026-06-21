import React from 'react'

export default function Hero({ content = {} }) {
  const name = content.hero_name || 'Ali Ahmed Bajhnoon'
  const description = content.hero_description || "I'm a web developer focused on building scalable applications, clean user experiences, and reliable systems."
  const tagline = content.hero_tagline || 'Web Developer • UI Lover • Accessible Design'
  const cvLink = content.hero_cv_link || 'https://example.com/resume.pdf'

  const heroImage = content.hero_image || new URL('/hero-photo.svg', import.meta.url).href
  const heroPublicTitle = content.hero_public_title || "Hi! I'm a full-stack designer turned developer."
  const heroPublicDescription = content.hero_public_description || 'Focused on modern web interfaces, intuitive motion, and delightful content.'

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-slate-50 to-white dark:from-cyan-500/10 dark:via-slate-900 dark:to-slate-950 shadow-2xl shadow-cyan-500/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_25%)]"></div>
      <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center p-10 md:p-16">
        <div className="space-y-6 animate-fade-in">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm">
            {tagline}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white">
            Hi, I'm {name}.
          </h1>
          <p className="max-w-xl text-slate-600 dark:text-slate-300 text-lg leading-8">
            {description}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={cvLink} target="_blank" rel="noreferrer" className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-6 py-3 font-semibold shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5">
              My CV
            </a>
            <a href="#contact" className="rounded-full border border-slate-300 dark:border-slate-700 px-6 py-3 text-slate-700 dark:text-slate-200 transition hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300">
              Contact me
            </a>
          </div>
        </div>
          <div className="relative flex justify-center items-center">
          <div className="relative w-full max-w-[320px] rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-950/70">
            <img src={heroImage} alt="Hero portrait" className="w-full rounded-[1.5rem] border border-slate-200 dark:border-slate-700" />
            <div className="mt-4 rounded-3xl bg-slate-900 px-4 py-3 text-white text-sm shadow-lg shadow-slate-900/20">
              <p className="font-semibold">{heroPublicTitle}</p>
              <p className="mt-2 text-slate-300">{heroPublicDescription}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

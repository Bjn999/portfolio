import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 space-y-8 animate-fade-in">
      <div className="space-y-3">
        <p className="text-accent font-semibold uppercase tracking-[0.3em]">Get in touch</p>
        <h2 className="text-3xl font-bold">Contact Me</h2>
        <p className="max-w-3xl text-slate-600 dark:text-slate-300">
          Have a work in mind or want to collaborate? Send a message and I’ll get back to you soon.
        </p>
      </div>
      <form className="w-full grid gap-4 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-black/10">
        <input className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400" placeholder="Your name" />
        <input className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400" placeholder="Your email" />
        <textarea className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400" rows="6" placeholder="Message" />
        <button className="w-fit rounded-full bg-slate-950 px-6 py-3 text-white transition hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400">Send Message</button>
      </form>
    </section>
  )
}

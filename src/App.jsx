import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Works from './components/Works'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Admin from './components/Admin'
import { ToastProvider } from './components/Toast'
import { getPublicContent } from './api/client'

export default function App() {
  const [content, setContent] = React.useState({ site: {}, skills: [], works: [] })

  const normalizeWork = (work) => ({
    tags: [],
    link: '#',
    title: '',
    description: '',
    ...work,
  })

  React.useEffect(() => {
    async function loadContent() {
      const res = await getPublicContent()
      if (!res?.error) {
        const works = (res.works || res.projects || []).map(normalizeWork)
        setContent({ site: res.site || {}, skills: res.skills || [], works })
      }
    }
    loadContent()
  }, [])

  // If path contains /admin, /admin-<slug> or ?admin=1, show admin UI (hidden entry)
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname
    const params = new URLSearchParams(window.location.search)
    if (pathname.startsWith('/admin') || params.has('admin')) return (
      <ToastProvider>
        <Admin />
      </ToastProvider>
    )
  }

  return (
    <ToastProvider>
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-500">
        <Header site={content.site} />
        <main className="max-w-6xl mx-auto px-6 py-16 space-y-24">
          <Hero content={content.site} />
          <About content={content.site} />
          <Skills skills={content.skills} />
          <Works works={content.works} />
          <Contact />
        </main>
        <Footer siteName={content.site.site_name} />
      </div>
    </ToastProvider>
  )
}

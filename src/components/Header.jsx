import React from 'react'

function ThemeToggle() {
  const [isDark, setIsDark] = React.useState(false)

  const toggle = () => {
    const html = document.documentElement
    const next = !html.classList.contains('dark')
    html.classList.toggle('dark', next)
    setIsDark(next)
    localStorage.theme = next ? 'dark' : 'light'
  }

  React.useEffect(() => {
    const stored = localStorage.theme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldUseDark = stored ? stored === 'dark' : prefersDark
    document.documentElement.classList.toggle('dark', shouldUseDark)
    setIsDark(shouldUseDark)
  }, [])

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="ml-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      {isDark ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M21 12.79A9 9 0 0111.21 3 7 7 0 1019 15.79z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12 4.75a.75.75 0 01.75-.75h0a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5zm0 12a.75.75 0 01.75-.75h0a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5zM5.22 6.22a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06L5.22 7.28a.75.75 0 010-1.06zm10.36 10.36a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zM4.75 12a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H5.5A.75.75 0 014.75 12zm12 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 0116.75 12zM5.22 17.78a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06L5.22 18.84a.75.75 0 010-1.06zm10.36-10.36a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06L16.58 8.48a.75.75 0 010-1.06zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
        </svg>
      )}
    </button>
  )
}

export default function Header({ site = {} }) {
  const title = site.site_name || site.hero_name || 'Your Name'
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-gray-900/60 border-b">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <a className="font-semibold text-lg" href="#">{title}</a>
        <nav className="flex items-center text-sm text-slate-700 dark:text-slate-300">
          <a className="mr-4 hover:text-cyan-500 transition" href="#about">About</a>
          <a className="mr-4 hover:text-cyan-500 transition" href="#skills">Skills</a>
          <a className="mr-4 hover:text-cyan-500 transition" href="#works">Works</a>
          <a className="mr-4 hover:text-cyan-500 transition" href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

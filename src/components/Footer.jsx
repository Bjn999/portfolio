import React from 'react'

export default function Footer({ siteName }) {
  const name = siteName || 'Your Name'

  return (
    <footer className="mt-20 py-8 text-center text-sm text-gray-600 dark:text-gray-400">
      <div className="max-w-4xl mx-auto px-6">
        © {new Date().getFullYear()} {name}. All rights reserved.
      </div>
    </footer>
  )
}

import React from 'react'

const ToastContext = React.createContext(null)

let idCounter = 1

export function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([])

  const show = (message, { type = 'success', duration = 3000 } = {}) => {
    const id = idCounter++
    setToasts((t) => [...t, { id, message, type }])
    if (duration > 0) setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), duration)
    return id
  }

  const remove = (id) => setToasts((t) => t.filter(x => x.id !== id))

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3">
        {toasts.map((toast) => (
          <div key={toast.id} className={`max-w-sm w-full px-4 py-3 rounded-lg shadow-lg transform transition-all duration-200 space-x-3 flex items-start ${toast.type === 'success' ? 'bg-green-600 text-white' : toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'}`}>
            <div className="flex-1 text-sm">{toast.message}</div>
            <button onClick={() => remove(toast.id)} className="ml-3 opacity-90 hover:opacity-100">✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    return () => {}
  }
  return ctx
}

export default ToastProvider

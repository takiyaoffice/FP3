import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

const ToastContext = createContext<(message: string) => void>(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const timer = useRef(0)
  const show = useCallback((m: string) => {
    window.clearTimeout(timer.current)
    setMessage(m)
    timer.current = window.setTimeout(() => setMessage(''), 2600)
  }, [])
  return (
    <ToastContext value={show}>
      {children}
      <div className="toast" role="status" data-open={message !== ''}>
        {message}
      </div>
    </ToastContext>
  )
}

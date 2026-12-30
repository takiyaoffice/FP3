import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import { App } from './App'
import { ToastProvider } from './components/Toast'
import './styles/base.css'
import './styles/components.css'
import './styles/screens.css'

// 1ファイル版は埋め込みフレーム内で開かれるため、URLを書き換えない MemoryRouter を使う
const Router = import.meta.env.MODE === 'single' ? MemoryRouter : HashRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <ToastProvider>
        <App />
      </ToastProvider>
    </Router>
  </StrictMode>,
)

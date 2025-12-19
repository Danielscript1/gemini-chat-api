import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toast'
import './index.css'
import Router from './routes/route'
import { initTheme } from './utils/theme'

initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router />
    <ToastContainer delay={3000} position='bottom-right'/>
  </StrictMode>,
)

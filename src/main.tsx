import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The JS shell clips the fallback article. Its links must not precede visible controls.
const fallbackArticle = document.querySelector<HTMLElement>('html.js body > article#aeo-main')
if (fallbackArticle) fallbackArticle.inert = true

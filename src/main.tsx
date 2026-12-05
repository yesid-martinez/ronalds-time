import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const appLoader = document.getElementById('app-loader')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

function dismissAppLoader() {
  if (!appLoader) return

  appLoader.classList.add('is-hidden')
  window.setTimeout(() => {
    appLoader.remove()
  }, 250)
}

requestAnimationFrame(() => {
  requestAnimationFrame(dismissAppLoader)
})

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts (render offline + in screenshots)
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/jetbrains-mono'

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

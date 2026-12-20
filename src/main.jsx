import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Nur die lateinischen Zeichensätze (inkl. ä, ö, ü, ß) – hält die App klein
import '@fontsource/fredoka/latin-600.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/nunito/latin-400.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/caveat/latin-600.css'
import './index.css'
import App from './App.jsx'
import { ProgressProvider } from './lib/progress.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </StrictMode>,
)

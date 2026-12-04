import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/mona-sans/wdth.css'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '../index.css'
import './card.css'
import { CardMaker } from './CardMaker'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CardMaker />
  </StrictMode>,
)

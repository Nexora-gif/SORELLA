import { StrictMode } from 'react'
import { preload } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { photos } from './config/store'
import './index.css'
import { photoSrc, photoSrcSet } from './lib/photo'

preload(photoSrc(photos.hero.url, 960), {
  as: 'image',
  imageSrcSet: photoSrcSet(photos.hero.url),
  imageSizes: '100vw',
  fetchPriority: 'high',
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

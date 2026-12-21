import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/schibsted-grotesk/latin-400'
import '@fontsource/schibsted-grotesk/latin-500'
import '@fontsource/schibsted-grotesk/latin-700'
import { startAnalytics } from './lib/visits.js'

// Two ways to see the portfolio, picked by the script in index.html: the 3D room on computers,
// and the scrolling site on phones and tablets (or anywhere with ?classic). Each loads on demand,
// so its styles never reach the other.
const views = {
  classic: () => import('./App.jsx'),
  room: () => import('./room/Room.jsx'),
}
const load = views[window.portfolioView] || views.room

startAnalytics()

load().then(({ default: View }) => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <View />
    </StrictMode>,
  )
})

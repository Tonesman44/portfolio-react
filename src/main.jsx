import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/schibsted-grotesk/latin-400'
import '@fontsource/schibsted-grotesk/latin-500'
import '@fontsource/schibsted-grotesk/latin-700'
import { startAnalytics } from './lib/visits.js'

// Two ways to see the portfolio: the 3D room, or the older scrolling site for anyone who adds
// ?classic to the address. Each is loaded on demand, so its styles never reach the other one.
const wantsClassic = new URLSearchParams(location.search).has('classic')
const load = wantsClassic ? () => import('./App.jsx') : () => import('./room/Room.jsx')

startAnalytics()

load().then(({ default: View }) => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <View />
    </StrictMode>,
  )
})

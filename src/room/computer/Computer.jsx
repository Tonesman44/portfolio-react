import { useEffect, useRef, useState } from 'react'
import { projects } from '../../data/projects.js'
import { m, BOZO_LESSONS, UNDER_LESSONS } from './data.js'
import BozoBash from './BozoBash.jsx'
import Underneath from './Underneath.jsx'
import SiteApp from './SiteApp.jsx'
import { Lessons } from './parts.jsx'
import './computer.css'

const site = (slug) => projects.find((p) => p.slug === slug)
const cover = (slug) => site(slug).media.slides[0].image
const APPS = [
  { id: 'bozo-bash', name: 'Bozo Bash', short: 'BB' },
  { id: 'underneath', name: 'The Underneath', short: 'U' },
  { id: 'movie-club-video', name: 'Movie Club Video', short: 'MC' },
  { id: 'fairmount-dog-co', name: 'Fairmount Dog Co.', short: 'F' },
  { id: 'activestaysplanned', name: 'ActiveStaysPlanned', short: 'AS' },
  { id: 'lessons', name: 'What I learned', short: '✎' },
]

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t) }, [])
  return <time>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>
}

// A tile plays its loop only while you point at it, so nothing decodes video on an idle desktop.
function Tile({ id, open, image, video, start = 0, title, line, tag, className = '' }) {
  const [on, setOn] = useState(false)
  return (
    <button className={`tile ${className}`} onClick={() => open(id)} onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)}>
      <img src={image} alt="" />
      {on && video && <video src={`${video}#t=${start}`} muted autoPlay loop playsInline />}
      <span className="tile-text">{tag && <em>{tag}</em>}<b>{title}</b><span>{line}</span></span>
    </button>
  )
}

function Home({ open }) {
  return (
    <div className="home">
      <Tile id="bozo-bash" open={open} className="big" image={m('bozo-cover.jpg')} video={m('bozo-huge-update.mp4')} start={40.4} tag="Huge update, December 2026" title="Bozo Bash" line="24 fighters, seven arenas, five modes. Live on Roblox." />
      <Tile id="underneath" open={open} className="big dark" image={m('underneath-cover.jpg')} video={m('floor-sewers.mp4')} tag="In development" title="The Underneath" line="Co-op horror. He hunts by sound." />
      <Tile id="movie-club-video" open={open} image={cover('movie-club-video')} title="Movie Club Video" line="Full stack, live, with a case study" />
      <Tile id="fairmount-dog-co" open={open} image={cover('fairmount-dog-co')} title="Fairmount Dog Co." line="Client site, shipped" />
      <Tile id="activestaysplanned" open={open} image={cover('activestaysplanned')} title="ActiveStaysPlanned" line="Travel booking, team of two" />
      <button className="note" onClick={() => open('lessons')}>
        <b>What I learned</b>
        <span>{BOZO_LESSONS[0].title}.</span>
        <span>{UNDER_LESSONS[0].title}.</span>
        <em>Read all {BOZO_LESSONS.length + UNDER_LESSONS.length}</em>
      </button>
    </div>
  )
}

function Notes() {
  const [game, setGame] = useState('under')
  return (
    <div className="app notes">
      <header className="app-bar"><h2>What I learned</h2>
        <div className="tabs2" role="tablist">
          <button role="tab" aria-selected={game === 'under'} onClick={() => setGame('under')}>From The Underneath</button>
          <button role="tab" aria-selected={game === 'bozo'} onClick={() => setGame('bozo')}>From Bozo Bash</button>
        </div>
      </header>
      <div className="app-body"><Lessons key={game} list={game === 'under' ? UNDER_LESSONS : BOZO_LESSONS} /></div>
    </div>
  )
}

/* The computer on the desk: a home screen, and one app per project.
   `here` is true while the camera is at the desk. `arrowsRef` and `backRef` let an open app take
   the arrow keys and Escape before the room does. */
export default function Computer({ here, arrowsRef, backRef }) {
  const [app, setApp] = useState('home')
  const root = useRef(null)
  useEffect(() => {
    if (app === 'home') return
    backRef.current = () => { setApp('home'); return true }
    return () => { backRef.current = null }
  }, [backRef, app])

  // Nothing plays to an empty chair: walking away stops every video, coming back restarts the silent loops
  useEffect(() => {
    for (const v of root.current.querySelectorAll('video')) {
      if (!here) v.pause()
      else if (v.loop) v.play().catch(() => {})
    }
  }, [here, app])

  return (
    <div className="pc" ref={root}>
      <main key={app} className="stage">
        {app === 'home' && <Home open={setApp} />}
        {app === 'bozo-bash' && <BozoBash p={site('bozo-bash')} />}
        {app === 'underneath' && <Underneath here={here} />}
        {app === 'lessons' && <Notes />}
        {projects.some((p) => p.slug === app && p.slug !== 'bozo-bash') && <SiteApp key={app} p={site(app)} arrowsRef={arrowsRef} />}
      </main>
      <nav className="taskbar" aria-label="Apps">
        <button className="home-btn" aria-current={app === 'home'} onClick={() => setApp('home')}>Home</button>
        {APPS.map((a) => (
          <button key={a.id} className={`ic ic-${a.id}`} aria-current={app === a.id} onClick={() => setApp(a.id)}><i aria-hidden="true">{a.short}</i>{a.name}</button>
        ))}
        <Clock />
      </nav>
    </div>
  )
}

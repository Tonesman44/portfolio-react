// Room mockup. Project and case study content comes straight from the real site data,
// so nothing here can drift from what the portfolio says.
import { projects } from '../src/data/projects.js'
import { caseStudies } from '../src/data/caseStudies.js'
import { site } from '../src/data/site.js'

const A = '../src/assets/'
const TUTV_PAGE = 'https://templetv.net/shows/temple-esports-central/marvel-rivals/'
const IG_POST = 'https://www.instagram.com/p/DIwbhHRtvo1/'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const out = (href, label, cls = '') => `<a class="${cls}" href="${href}" target="_blank" rel="noreferrer">${label}</a>`

/* ════════════ Content ════════════ */
const CRM = `<div class="crm" role="img" aria-label="Illustration of a CRM dashboard"><aside><i></i><i></i><i></i><i></i></aside><main>
  <div class="kpis"><div style="--k:#5b7cfa"><b>128</b><span>open deals</span></div><div style="--k:#17b8a6"><b>94%</b><span>on-time</span></div><div style="--k:#ff7a59"><b>6</b><span>apps live</span></div></div>
  <div class="lower"><div class="bars">${[38, 55, 46, 72, 60, 88, 70, 96].map((v) => `<i style="--v:${v}%"></i>`).join('')}</div>
  <div class="deals"><div style="--k:#5b7cfa">New lead<em>Mon</em></div><div style="--k:#17b8a6">Proposal<em>Wed</em></div><div style="--k:#ff7a59">Contract<em>Fri</em></div><div style="--k:#8f6bff">Renewal<em>Q1</em></div></div></div></main></div>`
const JOBS = [
  { c: 'Excellis Interactive', r: 'Full stack engineer', d: 'June 2025 to now', logo: 'logos/excellis.png', pic: CRM, s: ['.NET', 'Angular', 'Ionic', 'SQL', 'Claude Code'],
    b: ['Build and ship full-stack CRM applications end to end, from BRDs and Figma designs to .NET APIs and Angular front ends.', 'Own ongoing support for 6 legacy codebases without disrupting live users.', 'Helped build AI skills that draft BRDs and generate development tickets.'] },
  { c: 'Suitable', r: 'Software engineer intern', d: 'April 2023 to August 2024', logo: 'logos/suitable.png', pic: `<img src="${A}photos/suitable-group.jpg" alt="The Suitable team at a company event">`, s: ['React', 'Cypress', 'Jest', 'CircleCI', 'AWS'],
    b: ['Wrote Cypress end-to-end and Jest unit tests across the platform.', 'Converted legacy Angular components into modern React components.', 'Implemented a scheduler that automatically deletes unused AWS resources.'] },
  { c: 'Temple Esports', r: 'Head of competitive operations', d: 'Student leadership', logo: 'logos/temple-esports.png', pic: `<img src="${A}photos/esports-lab.jpg" alt="Temple players in the esports lab">`, s: ['Leadership', 'Event ops', 'Recruiting'],
    b: ['Directed competitive operations across multiple esports teams.', 'Organized and hosted a collegiate LAN tournament in Center City Philadelphia.', 'Played on the roster that won the 2026 NECC Division II national title.'],
    links: out(site.necc, 'NECC bracket ↗') + out(TUTV_PAGE, 'TempleTV episode ↗') },
]
const pola = (img, cap, r, href) => { const body = `<img src="${A}photos/${img}" alt=""><figcaption>${cap}</figcaption>`
  return href ? `<a class="pola" style="--r:${r}deg" href="${href}" target="_blank" rel="noreferrer">${body}</a>` : `<figure class="pola" style="--r:${r}deg">${body}</figure>` }
// The loose, fun layer under the cards
const FUN = [
  pola('suitable-badge.jpg', 'My Suitable badge', -5),
  pola('suitable-team.jpg', 'Summer offsite', 3),
  '<div class="ticket" style="--r:-2deg"><small>Admit one</small><b>Collegiate LAN</b><span>Center City Philadelphia<br>hosted by Temple Esports</span></div>',
  out(site.necc, '<i></i><b>2026</b>NECC Division II<br>National Champions<span>See the bracket ↗</span>', 'ribbon'),
  pola('tutv-episode.jpg', '▶ On air: TempleTV ↗', 2, TUTV_PAGE),
  pola('tutv-interview.jpg', 'Interview clip ↗', -3, IG_POST),
  pola('esports-broadcast.jpg', 'Cherry vs Drexel Gold', 4),
].join('')

// name, level 1-5, color group, where it was used
const S = (n, lv, g, used) => ({ n, lv, g, used })
const SKILLS = [
  S('JavaScript', 5, 1, 'Suitable, Excellis, the Fairmount Dog Co. site, and this portfolio.'), S('TypeScript', 4, 1, 'Angular and Ionic apps at Excellis, and the Movie Club Video front end.'),
  S('C#', 4, 1, '.NET APIs at Excellis, the Movie Club Video API, and ActiveStaysPlanned.'), S('Luau', 4, 1, '46K+ lines across the client and server of Brainrot Brawl.'),
  S('SQL', 4, 1, 'CRM data models at Excellis, PostgreSQL for Movie Club Video, SQL Server for ActiveStaysPlanned.'), S('Java', 3, 1, 'Temple coursework in data structures and program design.'),
  S('Python', 3, 1, 'Scripting, and the sync tool that keeps Brainrot Brawl’s Lua in git.'), S('HTML', 5, 1, 'Every front end I have shipped.'), S('CSS / Sass', 5, 1, 'Responsive UI at Excellis and Suitable, and the design systems for my own sites.'),
  S('React', 4, 2, 'Angular-to-React migration at Suitable, Fairmount Dog Co., and this portfolio.'), S('Angular', 4, 2, 'CRM front ends at Excellis, Movie Club Video on Angular 22, legacy components at Suitable.'),
  S('Ionic', 3, 2, 'Cross-platform mobile apps at Excellis.'), S('.NET', 4, 2, 'Backend APIs at Excellis and the ASP.NET Core 10 API behind Movie Club Video.'),
  S('ASP.NET MVC', 4, 2, 'The ActiveStaysPlanned migration from Web Forms.'), S('Roblox engine', 4, 2, 'Client-server architecture, DataStores, and MarketplaceService for Brainrot Brawl.'),
  S('Motion', 4, 2, 'Orchestrated animation on Fairmount Dog Co. and this site.'), S('Redux', 3, 2, 'State management in React apps at Suitable.'), S('Node.js', 3, 2, 'Build tooling and scripts.'),
  S('Cypress', 4, 3, 'End-to-end coverage of critical flows at Suitable.'), S('Jest', 4, 3, 'Unit tests across the Suitable platform.'), S('CircleCI', 3, 3, 'Pipelines and the automated test rerun system at Suitable.'), S('Postman', 4, 3, 'Testing and documenting REST APIs at Suitable.'),
  S('AWS', 3, 4, 'Automated cleanup of unused resources at Suitable.'), S('Git', 5, 4, 'Daily, everywhere.'), S('REST APIs', 4, 4, 'Designed at Excellis, built at Suitable, TMDB and Yelp in my own projects.'), S('Figma', 3, 4, 'Turning designs into Angular UI at Excellis.'), S('Vercel', 3, 4, 'Design handoff and prototypes at Excellis.'),
  S('Claude Code', 4, 5, 'Building AI skills that draft and review BRDs at Excellis, and a daily pair on Brainrot Brawl.'), S('Cursor', 4, 5, 'Day-to-day AI-assisted development.'),
  S('Agile sprints', 4, 6, 'Sprint planning and standups at Excellis and Suitable.'), S('Code review', 4, 6, 'Daily reviews with senior devs at Suitable, peers at Excellis.'), S('Prod support', 4, 6, 'Six legacy codebases at Excellis.'),
]
const LEVEL = ['', 'Learning', 'Comfy', 'Solid', 'Strong', 'Main']
const SCENES = { rain: 'Rain', sunset: 'Sunset', snow: 'Snow', garden: 'Garden', code: 'Code rain' }

/* ════════════ Places: where the camera goes ════════════
   t = point to look at, a = tilt (negative looks down), b = turn (negative looks left),
   w/h = how big the thing is, so the camera backs off just enough to fit it. */
const SPOTS = {
  room:       { label: 'Room',       t: [0, 70, -2400],       a: -3,  b: 0,   w: 2600, h: 1700, fw: .8, fh: .66, title: 'Welcome in', text: 'This is the whole portfolio. Click anything in the room and you walk over to it.' },
  window:     { label: 'Window',     t: [-700, -150, -2400],  a: 0,   b: 0,   w: 1050, h: 950,  title: 'The view is live code', text: 'Every frame is redrawn as colored text. Click the window to change the view.' },
  about:      { label: 'About',      t: [560, -560, -2400],   a: 0,   b: 0,   w: 1260, h: 500,  title: 'About me', text: 'Engineer by day, operator by night. Hover the photo to see it as code.' },
  projects:   { label: 'Projects',   t: [540, 45, -2320],     a: -2,  b: 0,   w: 1130, h: 670,  title: 'Projects', text: 'Pick a project, then use the tabs: screens, highlights, how it’s built, and the case study.' },
  experience: { label: 'Experience', t: [-1294, -110, -1250], a: 0,   b: -87, w: 1740, h: 1040, fh: .83, max: 2300, title: 'Experience', text: 'Pinned to the wall: where I have worked, plus a few souvenirs.' },
  skills:     { label: 'Skills',     t: [1218, -110, -1300],  a: 0,   b: 87,  w: 1440, h: 1040, fh: .8, max: 2200, title: 'Skills', text: 'One book per skill, taller means I reach for it more. Click a book to see where I used it.' },
  resume:     { label: 'Resume',     t: [120, 431, -1790],    a: -58, b: -3,  w: 470,  h: 470,  title: 'Resume', text: 'Left it on the desk for you. Grab the PDF from the sticky note.' },
  contact:    { label: 'Contact',    t: [410, 430, -1700],    a: -60, b: 0,   w: 250,  h: 340,  title: 'Contact', text: 'Pick up the phone.' },
}
const ORDER = Object.keys(SPOTS)

/* ════════════ Build the room ════════════ */
const pl = (cls, o, inner = '', tag = 'div', attr = '') =>
  `<${tag} class="p3 ${cls}" ${attr} style="--x:${o.x || 0}px;--y:${o.y || 0}px;--z:${o.z || 0}px;--w:${o.w}px;--h:${o.h}px;${o.ry ? `--ry:${o.ry}deg;` : ''}${o.rx ? `--rx:${o.rx}deg;` : ''}${o.rz ? `--rz:${o.rz}deg;` : ''}">${inner}</${tag}>`
const cross = (cls, o, inner = '') => pl(cls + ' two', o, inner) + pl(cls + ' two', { ...o, ry: 90 }, inner) // two crossed cards read as a solid object
const spot = (id, cls, o, inner) => pl(`spot ${cls}`, o, `<button class="hit" data-go="${id}" aria-label="Go to ${SPOTS[id].label}"></button>${inner}`, 'section', `data-spot="${id}" aria-label="${SPOTS[id].label}"`)
const tag = (id, o) => pl('tag', { w: 86 + SPOTS[id].label.length * 19, h: 60, ...o }, `<i></i>${SPOTS[id].label}`, 'button', `data-go="${id}"`)
const chips = (list, extra = '') => `<div class="chips">${list.map((s) => `<span>${s}</span>`).join('')}${extra}</div>`
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7)
const book = (k, off) => { const i = SKILLS.indexOf(k), h = hash(k.n)
  return `<button class="book" data-skill="${i}" style="--c:var(--g${k.g});--bw:${74 + h % 4 * 9}px;--bh:${168 + k.lv * 22}px;filter:brightness(${.9 + h % 5 * .045});${off != null ? `--off:${off}px` : ''}" aria-label="${k.n}, ${LEVEL[k.lv]}"><b>${k.n}</b><span>${LEVEL[k.lv]}</span></button>` }
const leaves = '<i style="--r:-34deg;--s:.78"></i><i style="--r:-16deg;--s:1.05"></i><i style="--r:2deg;--s:1.25"></i><i style="--r:19deg"></i><i style="--r:36deg;--s:.74"></i>'
const group = (g) => SKILLS.filter((k) => k.g === g)

const world = document.getElementById('world')
world.innerHTML = [
  // Shell: 2600 wide, 1700 tall, 2400 deep. y is down, the floor is at y = 850.
  pl('wall-back', { z: -2400, w: 2600, h: 1700 }),
  pl('wall-side', { x: -1300, z: -1200, w: 2400, h: 1700, ry: 90 }),
  pl('wall-side right', { x: 1300, z: -1200, w: 2400, h: 1700, ry: -90 }),
  pl('ceil', { y: -850, z: -1200, w: 2600, h: 2400, rx: -90 }),
  pl('floor', { y: 850, z: -1200, w: 2600, h: 2400, rx: 90 }),
  pl('skirt', { y: 822, z: -2398, w: 2600, h: 56 }),
  pl('skirt', { x: -1298, y: 822, z: -1200, w: 2400, h: 56, ry: 90 }),
  pl('skirt', { x: 1298, y: 822, z: -1200, w: 2400, h: 56, ry: -90 }),
  pl('spill', { x: -700, y: 848, z: -1880, w: 1300, h: 1000, rx: 90 }),
  pl('rug', { x: -120, y: 847, z: -1000, w: 1500, h: 900, rx: 90 }),
  pl('shade', { x: 540, y: 846, z: -1940, w: 1500, h: 1100, rx: 90 }),

  // Window and curtains
  spot('window', 'win', { x: -700, y: -150, z: -2396, w: 1000, h: 900 }, '<canvas id="rain" width="1000" height="900" aria-label="A view drawn entirely in text characters"></canvas>'),
  pl('rod', { x: -700, y: -640, z: -2376, w: 1340, h: 16 }),
  pl('curtain', { x: -1262, y: -120, z: -2378, w: 150, h: 1030 }, '<i></i>'),
  pl('curtain', { x: -138, y: -120, z: -2378, w: 150, h: 1030 }, '<i style="animation-delay:-3s"></i>'),

  // Floor plant in the back-left corner: leaves start where the pot ends
  // Flat cards facing the room (crossed cards made the leaves hang over the pot). The pot sits
  // just in front and hides the leaf bases, so every leaf grows up out of it.
  pl('leaves two', { x: -1170, y: 502, z: -2196, w: 460, h: 460, ry: 22 }, leaves),
  pl('pot two', { x: -1166, y: 776, z: -2180, w: 170, h: 148, ry: 22 }),

  // About: three matching frames standing on a picture ledge
  spot('about', 'about', { x: 560, y: -560, z: -2386, w: 1200, h: 400 }, `
    <figure class="frame photo"><img id="me" src="${A}photos/profile.jpg" alt="Antonio Fabrizio"><canvas id="meAscii" width="252" height="352" aria-hidden="true"></canvas><figcaption>hover: photo → code</figcaption></figure>
    <div class="frame"><h2>Engineer by day, operator by night</h2>
      <p>I’m a full stack engineer at Excellis Interactive and a 2026 graduate of Temple University. I work across the whole stack: .NET APIs, Angular and Ionic front ends, and the AI tooling that takes our team from a business request to sprint-ready tickets.</p>
      <dl><dt>Now</dt><dd>Full stack engineer, Excellis Interactive</dd><dt>Before</dt><dd>Software engineer intern, Suitable</dd><dt>Side quests</dt><dd>Movie Club Video and Brainrot Brawl</dd></dl></div>
    <div class="frame"><div class="cred"><small>Champion</small><b>2026 NECC Division II Nationals</b><span>Marvel Rivals · Temple Esports</span>${out(site.necc, 'See the bracket ↗')}</div>
      <div class="cred"><small>Degree</small><b>Temple University</b><span>B.S. Information Science and Technology · 2026</span></div></div>`),
  pl('ledge', { x: 560, y: -356, z: -2362, w: 1260, h: 76, rx: 90 }),
  pl('ledge', { x: 560, y: -346, z: -2324, w: 1260, h: 20 }),

  // Desk: top, apron, drawers on the right, a panel on the left. It stops short of the bookcase.
  pl('desk-top', { x: 540, y: 435, z: -1940, w: 1240, h: 900, rx: 90 }),
  pl('desk-face', { x: 540, y: 457, z: -1490, w: 1240, h: 44 }),
  pl('drawers', { x: 970, y: 664, z: -1500, w: 380, h: 372 }, '<i></i><i></i><i></i>'),
  pl('desk-face', { x: 780, y: 664, z: -1940, w: 880, h: 372, ry: -90 }),
  pl('desk-face two', { x: -78, y: 642, z: -1940, w: 900, h: 415, ry: 90 }),
  pl('desk-face two', { x: 1158, y: 642, z: -1940, w: 900, h: 415, ry: 90 }),

  // On the desk
  pl('base', { x: 540, y: 433, z: -2290, w: 340, h: 170, rx: 90 }),
  pl('stand', { x: 540, y: 398, z: -2326, w: 110, h: 76 }),
  pl('kbd', { x: 700, y: 432, z: -1780, w: 340, h: 130, rx: 90 }),
  pl('mouse', { x: 930, y: 432, z: -1780, w: 62, h: 100, rx: 90 }),
  cross('lamp-arm', { x: -30, y: 300, z: -2290, w: 12, h: 270 }),
  cross('lamp-head', { x: -30, y: 150, z: -2290, w: 190, h: 110 }),
  pl('lamp-pool', { x: 90, y: 433, z: -2080, w: 640, h: 560, rx: 90 }),

  // Monitor: a small app that reads the real project data
  spot('projects', 'monitor', { x: 540, y: 45, z: -2320, w: 1100, h: 640 }, `
    <div class="bar"><i></i><i></i><i></i>~/antonio/projects<span>${projects.length} projects</span></div>
    <div class="os stg"><nav id="appNav"></nav><div class="main" id="appMain"></div></div>`),

  // Resume: a smaller sheet under the desk lamp, clear of the keyboard and mouse
  spot('resume', 'paper', { x: 120, y: 431, z: -1790, w: 400, h: 516, rx: 90, rz: 5 }, `<div class="sheet">
    <h2>Antonio Fabrizio</h2><p class="sub">Full stack engineer · Horsham, PA · ${site.email}</p>
    <h3>Experience</h3>
    <h4>Excellis Interactive, Full stack engineer <em>June 2025 to present</em></h4>
    <ul><li>Build and ship full-stack CRM applications end to end with .NET, Angular, and Ionic.</li><li>Own ongoing support for 6 legacy codebases.</li><li>Helped build AI skills that draft BRDs and generate development tickets.</li></ul>
    <h4>Suitable, Software engineer intern <em>April 2023 to August 2024</em></h4>
    <ul><li>Cypress end-to-end and Jest unit tests across the platform.</li><li>Converted legacy Angular components to React.</li><li>CircleCI pipelines with an automated rerun system for failed tests.</li></ul>
    <h4>Temple University Esports, Head of competitive operations</h4>
    <ul><li>Directed competitive operations across multiple teams and hosted a collegiate LAN tournament.</li></ul>
    <h3>Projects</h3>
    <p><b>Movie Club Video</b> · Angular 22, ASP.NET Core 10, PostgreSQL. 148 club picks, 120+ API integration tests.</p>
    <p><b>Brainrot Brawl</b> · Luau, Roblox Studio. 15 fighters, 6 arenas, 46K+ lines.</p>
    <h3>Education</h3>
    <h4>Temple University <em>2026</em></h4><p>B.S. Information Science and Technology · GPA 3.5 / 4.0</p>
    <h3>Skills</h3><p style="max-width:300px">JavaScript, TypeScript, C#, SQL, Luau, React, Angular, Ionic, .NET, Cypress, Jest, AWS, Git, Claude Code</p>
    <div class="sticky">Take a copy<a href="/Antonio_Fabrizio_Resume.pdf" target="_blank">Download PDF</a><a href="/Antonio_Fabrizio_Resume.docx">Download DOCX</a></div></div>`),

  // Contact: phone between the resume and the keyboard, well away from the bookcase
  spot('contact', 'phone', { x: 410, y: 430, z: -1700, w: 176, h: 360, rx: 90, rz: 6 }, `<div class="handset">
    <h2>Say hi</h2><p>${site.location}. Happy to talk about roles, projects, or movies.</p>
    <a href="mailto:${site.email}"><b>Email</b><span>${site.email}</span></a>
    ${out(site.linkedin, '<b>LinkedIn</b><span>antonio-fabrizio</span>')}
    ${out(site.github, '<b>GitHub</b><span>Tonesman44</span>')}</div>`),

  // Experience: pin board, left wall. Cards on top, souvenirs underneath.
  spot('experience', 'board', { x: -1294, y: -110, z: -1250, w: 1700, h: 1000, ry: 90 }, `
    <svg viewBox="0 0 1656 956" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 30 Q140 90 290 62 Q558 130 827 74 Q1095 130 1364 62 Q1520 90 1666 30"/></svg>` + JOBS.map((j) => `
    <article class="job stg"><div class="pic">${j.pic}<span class="when">${j.d}</span></div>
    <header><img src="${A}${j.logo}" alt=""><div><h3>${j.c}</h3><div class="role">${j.r}</div></div></header>
    <ul>${j.b.map((b) => `<li>${b}</li>`).join('')}</ul>${chips(j.s, j.links || '')}</article>`).join('') + `<div class="fun">${FUN}</div>`),

  // Skills: a bookcase beside the desk, standing off the right wall
  spot('skills', 'shelf', { x: 1220, y: -110, z: -1300, w: 1400, h: 1000, ry: -90 }, `
    <div class="row"><em>Languages</em>${group(1).map((k) => book(k)).join('')}
      <div class="decor"><div class="sprout"><i style="--r:-28deg"></i><i style="--r:0deg"></i><i style="--r:26deg"></i></div>${out(site.necc, '<i></i><u></u><s>NECC D2<br>Champions 2026</s>', 'trophy')}</div></div>
    <div class="row"><em>Frameworks</em>${group(2).map((k) => book(k)).join('')}
      <div class="decor"><div class="stood"><img src="${A}photos/graduation-friends.jpg" alt="Graduation day at Temple"></div><img class="owl" src="${A}logos/temple-esports.png" alt="Temple Esports owl"></div></div>
    <div class="row"><em>Testing · Cloud and tools · AI · How I work</em>${[3, 4, 5].flatMap(group).map((k) => book(k)).join('')}
      <div class="pile">${group(6).map((k, i) => book(k, [14, 0, 22][i])).join('')}</div></div>`),
  pl('side-panel', { x: 1260, y: -110, z: -600, w: 80, h: 1000 }),
  pl('side-panel', { x: 1260, y: -110, z: -2000, w: 80, h: 1000, ry: 180 }),
  pl('side-panel', { x: 1260, y: -610, z: -1300, w: 80, h: 1400, rx: -90 }),

  // Floating labels (room view only)
  tag('window', { x: -700, y: -700, z: -2360 }),
  tag('about', { x: 560, y: -806, z: -2360 }),
  tag('projects', { x: 540, y: 398, z: -2280 }),
  tag('resume', { x: 110, y: 520, z: -1482 }),
  tag('contact', { x: 420, y: 520, z: -1482 }),
  tag('experience', { x: -1150, y: -690, z: -1250, ry: 40 }),
  tag('skills', { x: 1100, y: -670, z: -1300, ry: -40 }),
].join('')

document.getElementById('dock').innerHTML = ORDER.map((id) => `<button data-go="${id}">${SPOTS[id].label}</button>`).join('')

// Things that rise in, one after another, when you arrive at a spot
const STAGGER = { experience: '.job, .fun > *', skills: '.book, .decor > *', about: '.frame', contact: 'a', resume: '.sheet > *' }
Object.entries(STAGGER).forEach(([id, sel]) => document.querySelectorAll(`[data-spot="${id}"] :is(${sel})`).forEach((el, i) => { el.classList.add('stg'); el.style.setProperty('--i', i) }))

/* ════════════ The monitor app ════════════ */
const ui = { p: 0, tab: 'screens', n: 0, part: 0, play: false }
const slidesOf = (p) => p.media.type === 'reel'
  ? [{ image: p.media.cover, title: p.title, caption: p.tagline }, ...p.media.clips.map((c) => ({ image: c.poster, title: c.title, caption: c.caption, video: c.src }))]
  : p.media.slides.filter((s) => s.image)
const statTiles = (list) => `<div class="stats">${list.map((s) => `<div><b>${s.n}${s.suffix || ''}</b><span>${s.label}</span></div>`).join('')}</div>`
const PANES = {
  screens(p) {
    const sl = slidesOf(p), s = sl[ui.n]
    return `<div class="shot">${ui.play && s.video ? `<video src="${s.video}" poster="${s.image}" controls autoplay muted playsinline></video>` : `<img src="${s.image}" alt="${s.title}">${s.video ? '<button class="play" data-play>▶ Play clip</button>' : ''}`}
        <button class="arrow prev" data-step="-1" aria-label="Previous screen">‹</button><button class="arrow next" data-step="1" aria-label="Next screen">›</button></div>
      <div class="strip">${sl.map((x, n) => `<button data-shot="${n}" aria-current="${n === ui.n}" aria-label="${x.title}"><img src="${x.image}" alt="" loading="lazy"></button>`).join('')}</div>
      <div class="cap"><div><b>${s.title}</b><span>${s.caption}</span></div><em>${ui.n + 1} / ${sl.length}</em></div>`
  },
  overview: (p) => `<div class="k">${p.kicker} · ${p.context}</div><h3>${p.title}</h3><p>${p.summary}</p>
    ${p.stats ? statTiles(p.stats) : ''}<div class="links">${p.links.map((l) => out(l.href, l.label + ' ↗')).join('')}</div>`,
  highlights: (p) => `<div class="k">What I built</div><h3>${p.title}</h3><ul class="ticks">${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>${chips(p.stack)}`,
  built(p) {
    const cs = caseStudies[p.slug]
    return `<div class="k">How it’s built</div>${p.framework.map((f) => `<p>${f}</p>`).join('')}
      ${cs ? `<div class="arch">${cs.architecture.map((n) => `<div><b>${n.name}</b><span>${n.detail}</span></div>`).join('')}<div class="side"><b>${cs.sidecar.name}</b><span>${cs.sidecar.detail}</span></div></div>${statTiles(cs.footer)}` : chips(p.stack)}`
  },
  case(p) {
    const cs = caseStudies[p.slug], part = cs.parts[ui.part]
    return `<div class="parts" role="tablist">${cs.parts.map((x, i) => `<button role="tab" data-part="${i}" aria-selected="${i === ui.part}">0${i + 1} ${x.tab}</button>`).join('')}</div>
      <div class="case"><div><h4>The problem</h4><p>${part.problem}</p><h4>What I built</h4><ul>${part.solution.map((s) => `<li>${s}</li>`).join('')}</ul><h4>Result</h4><p>${part.result}</p></div>
      <figure class="code"><figcaption><span>${part.code.file}</span><span>${part.code.lang}</span></figcaption><pre>${esc(part.code.text)}</pre></figure></div>`
  },
}
function renderApp(fresh = true) {
  const p = projects[ui.p]
  const tabs = [['screens', 'Screens'], ['overview', 'Overview'], ['highlights', 'Highlights'], ...(p.framework ? [['built', 'How it’s built']] : []), ...(caseStudies[p.slug] ? [['case', 'Case study']] : [])]
  if (!tabs.some((t) => t[0] === ui.tab)) ui.tab = 'screens'
  document.getElementById('appNav').innerHTML = projects.map((x, i) => `<button data-proj="${i}" aria-current="${i === ui.p}"><b>${x.title}</b><span>${x.kicker}</span></button>`).join('')
  document.getElementById('appMain').innerHTML = `<div class="tabs" role="tablist">${tabs.map(([k, v]) => `<button role="tab" data-tab="${k}" aria-selected="${k === ui.tab}">${v}</button>`).join('')}</div>
    <div class="pane pane-${ui.tab} ${fresh ? 'fresh' : ''}">${PANES[ui.tab](p)}</div>`
}
const stepShot = (d) => { const n = slidesOf(projects[ui.p]).length; ui.n = (ui.n + d + n) % n; ui.play = false; renderApp(false) }
renderApp()

/* ════════════ Camera: one spring drives every move ════════════ */
const scene = document.getElementById('scene')
const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
let P = 1000, at = 'room'
const cam = { s: [0, -900, 2600, -16, 0], v: [0, 0, 0, 0, 0], t: [0, 0, 0, 0, 0] } // x, y, z, tilt, turn
const mouse = { x: 0, y: 0, sx: 0, sy: 0 }

function poseFor(id) {
  const s = SPOTS[id], vw = innerWidth, vh = innerHeight
  const fw = s.fw || .8, fh = s.fh || .72
  // Never back the camera out through the opposite wall: narrow screens crop instead
  const d = Math.min(s.max || 1e9, P * Math.max(s.w / (vw * (vw < 700 && id === 'room' ? 1.9 : fw)), s.h / (vh * fh)))
  const dir = new DOMMatrix().rotateAxisAngleSelf(0, 1, 0, -s.b).rotateAxisAngleSelf(1, 0, 0, -s.a).transformPoint({ x: 0, y: 0, z: 1 })
  return [s.t[0] + d * dir.x, s.t[1] + d * dir.y, s.t[2] + d * dir.z, s.a, s.b]
}
function layout() {
  P = Math.max(innerWidth * .72, innerHeight * 1.15)
  scene.style.perspective = P + 'px'
  cam.t = poseFor(at)
  if (reduce) { cam.s = [...cam.t]; cam.v.fill(0) }
}
const cap = document.getElementById('caption')
function say(title, text, extra = '') {
  cap.classList.add('swap')
  setTimeout(() => { cap.children[0].textContent = title; cap.children[1].textContent = text; cap.children[2].innerHTML = extra; cap.classList.remove('swap') }, 180)
}
const sceneChips = () => Object.entries(SCENES).map(([k, v]) => `<button data-scene="${k}" aria-pressed="${k === sceneNow()}">${v}</button>`).join('')
function go(id, push = true) {
  if (!SPOTS[id]) id = 'room'
  at = id
  document.body.dataset.at = id
  document.querySelectorAll('[data-spot]').forEach((el) => el.classList.toggle('is-here', el.dataset.spot === id))
  document.querySelectorAll('#dock [data-go]').forEach((b) => b.setAttribute('aria-current', b.dataset.go === id))
  document.querySelectorAll('.book.sel').forEach((b) => b.classList.remove('sel'))
  say(SPOTS[id].title, SPOTS[id].text, id === 'window' ? sceneChips() : '')
  if (push) history.replaceState(null, '', id === 'room' ? location.pathname : '#' + id)
  layout()
}

const K = 11, DAMP = 2 * Math.sqrt(K) // critically damped: eases in and out, never overshoots
let last = performance.now(), asciiClock = 0
function frame(now) {
  // Advance in small fixed steps, so a slow frame moves the camera further instead of slowing it down
  const dt = Math.min((now - last) / 1000, .25); last = now
  for (let left = dt; left > 0; left -= 1 / 120) {
    const h = Math.min(left, 1 / 120)
    for (let i = 0; i < 5; i++) {
      cam.v[i] += (-K * (cam.s[i] - cam.t[i]) - DAMP * cam.v[i]) * h
      cam.s[i] += cam.v[i] * h
    }
  }
  mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 4)
  mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 4)
  const sway = at === 'room' ? 1 : .3
  const breathe = reduce ? 0 : Math.sin(now / 2600) * .12 // the room is never perfectly still
  const [x, y, z, a, b] = cam.s
  world.style.transform = `translateZ(${P}px) rotateX(${a - mouse.sy * 1.4 * sway + breathe}deg) rotateY(${b + mouse.sx * 2.2 * sway}deg) translate3d(${-x - mouse.sx * 40 * sway}px,${-y}px,${-z}px)`
  if (now - asciiClock > (reduce ? 400 : 66)) { asciiClock = now; drawWindow(now / 1000) }
  requestAnimationFrame(frame)
}

/* ════════════ Input ════════════ */
document.addEventListener('click', (e) => {
  const hit = (sel) => e.target.closest(sel)
  let el
  if ((el = hit('[data-go]'))) return go(el.dataset.go)
  if ((el = hit('[data-theme-btn]'))) return setTheme(el.dataset.themeBtn)
  if ((el = hit('[data-scene]'))) return setScene(el.dataset.scene)
  if ((el = hit('[data-proj]'))) { Object.assign(ui, { p: +el.dataset.proj, n: 0, part: 0, play: false }); return renderApp() }
  if ((el = hit('[data-tab]'))) { ui.tab = el.dataset.tab; ui.play = false; return renderApp() }
  if ((el = hit('[data-part]'))) { ui.part = +el.dataset.part; return renderApp() }
  if ((el = hit('[data-shot]'))) { ui.n = +el.dataset.shot; ui.play = false; return renderApp(false) }
  if ((el = hit('[data-step]'))) return stepShot(+el.dataset.step)
  if (hit('[data-play]')) { ui.play = true; return renderApp(false) }
  if ((el = hit('[data-skill]'))) {
    const k = SKILLS[el.dataset.skill]
    document.querySelectorAll('.book.sel').forEach((b) => b.classList.remove('sel'))
    el.classList.add('sel')
    return say(`${k.n} · ${LEVEL[k.lv]}`, k.used)
  }
  if (hit('.win.is-here')) { const keys = Object.keys(SCENES); return setScene(keys[(keys.indexOf(sceneNow()) + 1) % keys.length]) }
  if (hit('.hud') || hit('.spot.is-here')) return
  if (at !== 'room') go('room') // click empty space to step back
})
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') go('room')
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  if (!step) return
  if (at === 'projects' && ui.tab === 'screens') return stepShot(step)
  go(ORDER[(ORDER.indexOf(at) + step + ORDER.length) % ORDER.length])
})
if (matchMedia('(hover: hover)').matches && !reduce) addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1 })
addEventListener('resize', layout)
addEventListener('hashchange', () => go(location.hash.slice(1), false))

let scenePick = null // null = follow the theme
const sceneNow = () => scenePick || { rain: 'rain', golden: 'sunset', terminal: 'code' }[root.dataset.theme]
const rainCanvas = document.getElementById('rain')
function setScene(name) {
  rainCanvas.classList.add('dip') // quick fade so the view changes instead of snapping
  setTimeout(() => { scenePick = name; rainCanvas.classList.remove('dip') }, 170)
  document.querySelectorAll('[data-scene]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.scene === name))
}
function setTheme(name) {
  root.dataset.theme = name
  scenePick = null
  document.querySelectorAll('[data-theme-btn]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeBtn === name))
  document.querySelectorAll('[data-scene]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.scene === sceneNow()))
  photoToAscii()
}

/* ════════════ Code art: picture → text ════════════
   1. Draw the picture tiny: one pixel per character cell.
   2. Read each pixel's brightness and pick a character: dark = sparse, bright = dense.
   3. Print that character in the pixel's own color.
   4. Do it again next frame. */
const RAMP = ' .,:;-~=+*xX#%@'
function ascii(target, cols, rows, paint) {
  const src = document.createElement('canvas'); src.width = cols; src.height = rows
  const sx = src.getContext('2d', { willReadFrequently: true })
  const cx = target.getContext('2d')
  const cw = target.width / cols, ch = target.height / rows
  return (...args) => {
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.filter = 'none'
    paint(sx, cols, rows, ...args)
    const px = sx.getImageData(0, 0, cols, rows).data
    cx.fillStyle = getComputedStyle(root).getPropertyValue('--ascii-bg')
    cx.fillRect(0, 0, target.width, target.height)
    cx.font = `600 ${ch * .92}px JetBrains Mono, monospace`; cx.textBaseline = 'top'
    const mono = root.dataset.theme === 'terminal' && target.id === 'meAscii'
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2]
      const l = (.299 * r + .587 * g + .114 * b) / 255
      if (l < .045) continue
      const k = (105 + 150 * l) / Math.max(r, g, b, 1) // lift the color so the letters glow
      cx.fillStyle = mono ? `rgb(${40 + 20 * l},${120 + 135 * l},${90 + 70 * l})` : `rgb(${r * k | 0},${g * k | 0},${b * k | 0})`
      cx.fillText(RAMP[Math.min(RAMP.length - 1, l * RAMP.length * 1.15 | 0)], x * cw, y * ch)
    }
    return { cx, cw, ch }
  }
}

// Things outside the window
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const towers = Array.from({ length: 22 }, (_, i) => ({ x: i * 4.6 + rnd() * 2 - 1, w: 3 + rnd() * 4 | 0, h: 9 + rnd() * 24 | 0, lit: Array.from({ length: 40 }, () => rnd()) }))
const drops = Array.from({ length: 110 }, () => ({ x: rnd() * 110, y: rnd() * 56, v: .7 + rnd() * 1.1, n: 2 + rnd() * 3 | 0 }))
const flakes = Array.from({ length: 90 }, () => ({ x: rnd() * 100, y: rnd() * 56, v: .12 + rnd() * .25, p: rnd() * 6 }))
const clouds = Array.from({ length: 5 }, () => ({ x: rnd() * 100, y: 6 + rnd() * 16, r: 6 + rnd() * 7, v: .5 + rnd() }))
const streams = Array.from({ length: 46 }, (_, i) => ({ x: i * 2.2 + rnd(), y: rnd() * 80 - 30, v: .4 + rnd() * .9, n: 6 + rnd() * 12 | 0 }))
const blooms = Array.from({ length: 15 }, (_, i) => ({ x: 6 + i * 6.3 + rnd() * 3, h: 14 + rnd() * 26, r: 2.2 + rnd() * 2, c: ['#ff5d8f', '#ffd23f', '#ff7b54', '#c77dff', '#fff1b8', '#ff4d6d', '#7bdff2'][i % 7], p: rnd() * 6 }))
const flies = Array.from({ length: 16 }, () => ({ x: rnd() * 100, y: 8 + rnd() * 36, p: rnd() * 6 }))
const GLYPHS = '01{}[]<>/=;:+*#$&'
let flash = 0, nextFlash = 6, shownFlash = 0

function sillPlant(sx, H, t) {
  const sway = (h) => Math.sin(t * .9 + h) * h * .07
  sx.fillStyle = '#b5623c'; sx.fillRect(11, H - 8, 11, 8); sx.fillStyle = '#d07a4c'; sx.fillRect(10, H - 9, 13, 2);
  [[16, 22, '#ff5d8f'], [12, 17, '#ffd23f'], [20, 18, '#ff7b54'], [9, 12, '#c77dff'], [23, 11, '#ff5d8f'], [16, 12, '#fff1b8']].forEach(([x, h, c], i) => {
    sx.strokeStyle = '#3fae5a'; sx.lineWidth = 1; sx.beginPath(); sx.moveTo(16.5, H - 9)
    sx.quadraticCurveTo(x, H - 9 - h * .5, x + sway(h), H - 9 - h); sx.stroke()
    sx.fillStyle = c; sx.beginPath(); sx.arc(x + sway(h), H - 9 - h, 2.3 + (i % 2) * .7, 0, 7); sx.fill()
  })
}
function paintCity(sx, W, H, t, mode) {
  const sky = { rain: ['#02040a', '#0b1a33', '#1b3355'], sunset: ['#2d2160', '#d0566a', '#ffd98a'], snow: ['#0a0f20', '#252f52', '#59648f'] }[mode]
  const g = sx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, sky[0]); g.addColorStop(.62, sky[1]); g.addColorStop(1, sky[2])
  sx.fillStyle = g; sx.fillRect(0, 0, W, H)
  if (mode === 'sunset') {
    sx.fillStyle = '#fff1b8'; sx.beginPath(); sx.arc(70, 36, 7, 0, 7); sx.fill()
    sx.fillStyle = 'rgba(255, 214, 190, .55)'
    clouds.forEach((c) => { const x = (c.x + t * c.v) % 130 - 15; sx.beginPath(); sx.ellipse(x, c.y, c.r, c.r * .32, 0, 0, 7); sx.fill() })
  } else {
    sx.fillStyle = '#cfd9ee'; sx.beginPath(); sx.arc(78, 10, 4.5, 0, 7); sx.fill()
    sx.fillStyle = sky[0]; sx.beginPath(); sx.arc(76.3, 9, 4, 0, 7); sx.fill()
    if (mode === 'rain') {
      if (t > nextFlash) { flash = 1; nextFlash = t + 7 + Math.random() * 9 }
      if (flash > .02) { sx.fillStyle = `rgba(170, 195, 255, ${flash * .45})`; sx.fillRect(0, 0, W, H); flash *= .8 } else flash = 0
    }
  }
  const wall = { rain: '#18233b', sunset: '#3a1d3c', snow: '#1d2740' }[mode]
  towers.forEach((b, bi) => {
    sx.fillStyle = wall; sx.fillRect(b.x, H - 7 - b.h, b.w, b.h)
    if (mode === 'snow') { sx.fillStyle = '#e8f0ff'; sx.fillRect(b.x, H - 8 - b.h, b.w, 1.4) }
    let n = 0
    for (let y = H - 5 - b.h; y < H - 9; y += 2) for (let x = b.x + .5; x < b.x + b.w - 1; x += 2) {
      const on = (b.lit[n++ % 40] + Math.floor(t / 5 + bi) * .37) % 1 > (mode === 'sunset' ? .78 : .55)
      if (on) { sx.fillStyle = mode === 'sunset' ? '#ffe9a8' : '#ffc874'; sx.fillRect(x, y, 1, 1) }
    }
  })
  sx.fillStyle = { rain: '#0a1120', sunset: '#28142b', snow: '#c9d4ee' }[mode]; sx.fillRect(0, H - 7, W, 7)
  sillPlant(sx, H, t)
}
function paintGarden(sx, W, H, t) {
  sx.fillStyle = '#020503'; sx.fillRect(0, 0, W, H)
  sx.fillStyle = '#123a1c'; sx.fillRect(0, H - 4, W, 4)
  blooms.forEach((f) => {
    const sway = Math.sin(t * .8 + f.p) * f.h * .08, tx = f.x + sway, ty = H - 4 - f.h
    sx.strokeStyle = '#2f9e4f'; sx.lineWidth = 1.2; sx.beginPath(); sx.moveTo(f.x, H - 4); sx.quadraticCurveTo(f.x, H - 4 - f.h * .5, tx, ty); sx.stroke()
    sx.fillStyle = '#2f9e4f'; sx.beginPath(); sx.ellipse(f.x + 2 + sway * .4, H - 4 - f.h * .45, 2.6, 1, -.6, 0, 7); sx.fill()
    sx.fillStyle = f.c
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * .15 + f.p; sx.beginPath(); sx.arc(tx + Math.cos(a) * f.r, ty + Math.sin(a) * f.r, f.r * .72, 0, 7); sx.fill() }
    sx.fillStyle = '#fff6c9'; sx.beginPath(); sx.arc(tx, ty, f.r * .55, 0, 7); sx.fill()
  })
}
function paintCode(sx, W, H) {
  sx.fillStyle = '#010503'; sx.fillRect(0, 0, W, H)
  sx.fillStyle = '#21b673'; sx.textAlign = 'center'; sx.textBaseline = 'middle'
  sx.font = 'bold 19px Arial, sans-serif'; sx.fillText('ANTONIO', W / 2, H * .36)
  sx.font = 'bold 17px Arial, sans-serif'; sx.fillText('FABRIZIO', W / 2, H * .66)
  sx.textAlign = 'start'
}

const renderView = ascii(rainCanvas, 100, 56, (sx, W, H, t, mode) => (mode === 'garden' ? paintGarden : mode === 'code' ? paintCode : paintCity)(sx, W, H, t, mode))
function drawWindow(t) {
  const mode = sceneNow()
  const { cx, cw, ch } = renderView(t, mode)
  const put = (c, x, y, color) => { cx.fillStyle = color; cx.fillText(c, (x | 0) * cw, (y | 0) * ch) }
  if (mode === 'rain') drops.forEach((d) => {
    d.y += d.v; d.x -= d.v * .22
    if (d.y > 58) { d.y = -4; d.x = Math.random() * 112 }
    for (let i = 0; i < d.n; i++) put('/', d.x + i * .22, d.y - i, `rgba(150, 195, 255, ${.85 - i * .22})`)
  })
  if (mode === 'snow') flakes.forEach((f) => {
    f.y += f.v; if (f.y > 50) { f.y = -1; f.x = Math.random() * 100 }
    put(f.v > .25 ? '*' : '.', f.x + Math.sin(t + f.p) * 1.5, f.y, `rgba(240, 246, 255, ${.5 + f.v * 1.6})`)
  })
  if (mode === 'sunset') for (let i = 0; i < 4; i++) put(Math.sin(t * 4 + i) > 0 ? 'v' : '~', (t * (3 + i) + i * 27) % 110 - 5, 8 + i * 4 + Math.sin(t + i) * 2, 'rgba(40, 20, 50, .9)')
  if (mode === 'garden') flies.forEach((f) => put('*', f.x + Math.sin(t * .5 + f.p) * 5, f.y + Math.cos(t * .4 + f.p) * 3, `rgba(255, 240, 150, ${.25 + .75 * Math.abs(Math.sin(t * 1.3 + f.p))})`))
  if (mode === 'code') streams.forEach((s) => {
    s.y += s.v; if (s.y - s.n > 58) { s.y = -Math.random() * 20 }
    for (let i = 0; i < s.n; i++) put(GLYPHS[(s.x * 7 + (s.y - i | 0) * 13 + (t * 3 | 0) * (i % 3 === 0)) % GLYPHS.length | 0], s.x, s.y - i, i === 0 ? '#eafff4' : `rgba(57, 255, 156, ${.8 - i / s.n * .75})`)
  })
  // Lightning lights the room for a moment
  const f = mode === 'rain' ? Math.round(flash * 10) / 10 : 0
  if (f !== shownFlash) { shownFlash = f; world.style.setProperty('--flash', f) }
}

// The same trick on a photo (needs the dev server: browsers block pixel reads on file://)
const me = document.getElementById('me'), meCanvas = document.getElementById('meAscii')
const renderMe = ascii(meCanvas, 44, 48, (sx, W, H) => {
  const s = Math.max(W / me.naturalWidth, H / me.naturalHeight), w = me.naturalWidth * s, h = me.naturalHeight * s
  sx.filter = 'contrast(1.25) brightness(1.1)'; sx.drawImage(me, (W - w) / 2, (H - h) / 2, w, h)
})
function photoToAscii() { try { if (me.naturalWidth) renderMe() } catch { meCanvas.style.display = 'none' } }
me.addEventListener('load', photoToAscii)

/* ════════════ Start ════════════ */
go(location.hash.slice(1) || 'room', false)
document.fonts.ready.then(photoToAscii)
requestAnimationFrame(frame)
Object.assign(window, { room: { go, setScene, setTheme, cam, mouse, ui, renderApp } }) // handy in the console

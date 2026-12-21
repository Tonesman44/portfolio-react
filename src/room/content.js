// Words and pictures for the room. Projects and the case study come from src/data, so the
// monitor can never drift from the rest of the portfolio; the lists here are room-only copy.
import { site } from '../data/site.js'
import excellisLogo from '../assets/logos/excellis.png'
import suitableLogo from '../assets/logos/suitable.png'
import owlLogo from '../assets/logos/temple-esports.png'
import profile from '../assets/photos/profile.jpg'
import suitableGroup from '../assets/photos/suitable-group.jpg'
import suitableBadge from '../assets/photos/suitable-badge.jpg'
import suitableTeam from '../assets/photos/suitable-team.jpg'
import esportsLab from '../assets/photos/esports-lab.jpg'
import esportsBroadcast from '../assets/photos/esports-broadcast.jpg'
import tutvEpisode from '../assets/photos/tutv-episode.jpg'
import tutvInterview from '../assets/photos/tutv-interview.jpg'
import gradFriends from '../assets/photos/graduation-friends.jpg'

export const photos = { profile, gradFriends, owlLogo }

export const TUTV_PAGE = 'https://templetv.net/shows/temple-esports-central/marvel-rivals/'
export const IG_POST = 'https://www.instagram.com/p/DIwbhHRtvo1/'

/* Places the camera can go.
   t = point to look at, a = tilt (negative looks down), b = turn (negative looks left),
   w/h = how big the thing is, so the camera backs off just enough to fit it.
   pw/ph = its full size when that is bigger than what fits, so you can drag across the rest.
   min = never show it smaller than this many pixels tall (small screens zoom in and drag instead). */
export const SPOTS = {
  room:       { label: 'Room',       t: [0, 70, -2400],       a: -3,  b: 0,   w: 2600, h: 1700, fw: .8, fh: .66, title: 'Welcome in', text: 'This is the whole portfolio. Tap anything to walk over to it, and drag to look around.' },
  window:     { label: 'Window',     t: [-700, -150, -2400],  a: 0,   b: 0,   w: 1050, h: 950,  title: 'The view is live code', text: 'Every frame is redrawn as colored text. Click the window to change the view.' },
  about:      { label: 'About',      t: [560, -560, -2400],   a: 0,   b: 0,   w: 1260, h: 500,  title: 'About me', text: 'Engineer by day, operator by night. Hover the photo to see it as code.' },
  projects:   { label: 'Projects',   t: [540, 45, -2320],     a: -2,  b: 0,   w: 1130, h: 670,  title: 'Projects', text: 'Pick a project, then use the tabs: screens, highlights, how it’s built, and the case study.' },
  experience: { label: 'Experience', t: [-1294, -110, -1250], a: 0,   b: -87, w: 1740, h: 1040, fh: .83, max: 2300, title: 'Experience', text: 'Pinned to the wall: where I have worked, plus a few souvenirs.' },
  skills:     { label: 'Skills',     t: [1218, -110, -1300],  a: 0,   b: 87,  w: 1440, h: 1040, fh: .8, max: 2200, title: 'Skills', text: 'One book per skill, taller means I reach for it more. Click a book to see where I used it.' },
  resume:     { label: 'Resume',     t: [-700, 556, -2085],   a: -90, b: 0,   w: 640,  h: 540, fh: .88, min: 940, title: 'Resume', text: 'The full resume, straight from above. Grab the PDF from the sticky note.' },
  contact:    { label: 'Contact',    t: [130, 430, -1780],    a: -60, b: 0,   w: 250,  h: 340,  title: 'Contact', text: 'Pick up the phone.' },
}
export const ORDER = Object.keys(SPOTS)

export const JOBS = [
  { company: 'Excellis Interactive', role: 'Full stack engineer', dates: 'June 2025 to now', logo: excellisLogo, crm: true, stack: ['.NET', 'Angular', 'Ionic', 'SQL', 'Claude Code'],
    bullets: ['Build and ship full-stack CRM applications end to end, from BRDs and Figma designs to .NET APIs and Angular front ends.', 'Own ongoing support for 6 legacy codebases without disrupting live users.', 'Helped build AI skills that draft BRDs and generate development tickets.'] },
  { company: 'Suitable', role: 'Software engineer intern', dates: 'April 2023 to August 2024', logo: suitableLogo, photo: suitableGroup, alt: 'The Suitable team at a company event', stack: ['React', 'Cypress', 'Jest', 'CircleCI', 'AWS'],
    bullets: ['Wrote Cypress end-to-end and Jest unit tests across the platform.', 'Converted legacy Angular components into modern React components.', 'Implemented a scheduler that automatically deletes unused AWS resources.'] },
  { company: 'Temple Esports', role: 'Head of competitive operations', dates: 'Student leadership', logo: owlLogo, photo: esportsLab, alt: 'Temple players in the esports lab', stack: ['Leadership', 'Event ops', 'Recruiting'],
    bullets: ['Directed competitive operations across multiple esports teams.', 'Organized and hosted a collegiate LAN tournament in Center City Philadelphia.', 'Played on the roster that won the 2026 NECC Division II national title.'],
    links: [{ href: site.necc, label: 'NECC bracket ↗' }, { href: TUTV_PAGE, label: 'TempleTV episode ↗' }] },
]

// The loose, fun layer pinned under the cards
export const SOUVENIRS = [
  { kind: 'pola', img: suitableBadge, cap: 'My Suitable badge', r: -5 },
  { kind: 'pola', img: suitableTeam, cap: 'Summer offsite', r: 3 },
  { kind: 'ticket', r: -2 },
  { kind: 'ribbon', href: site.necc },
  { kind: 'pola', img: tutvEpisode, cap: '▶ On air: TempleTV ↗', r: 2, href: TUTV_PAGE },
  { kind: 'pola', img: tutvInterview, cap: 'Interview clip ↗', r: -3, href: IG_POST },
  { kind: 'pola', img: esportsBroadcast, cap: 'Cherry vs Drexel Gold', r: 4 },
]

// name, level 1-5, shelf color group, where it was used
const S = (name, level, group, used) => ({ name, level, group, used })
export const SKILLS = [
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
export const LEVEL = ['', 'Learning', 'Comfy', 'Solid', 'Strong', 'Main']

export const THEMES = { rain: 'Rainy night', golden: 'Golden hour' }
export const SCENES = { rain: 'Rain', sunset: 'Sunset', snow: 'Snow', garden: 'Garden', code: 'Code rain' }
export const THEME_SCENE = { rain: 'rain', golden: 'sunset' } // the view each theme opens with

// The full resume, same wording as the PDF in /public. Update both together.
export const RESUME = {
  education: {
    head: 'Temple University', where: 'Philadelphia, PA · GPA 3.5 / 4.0 · May 2026',
    lines: [
      ['', 'Bachelor of Science in Information Science & Technology'],
      ['Relevant coursework', 'Data Structures, Program Design and Abstraction, Component-Based Software Design, Database Management Systems, Computer Architecture, Operating Systems and Networking, Mathematical Concepts in Computing, Problem Solving and Programming in Python, Calculus I, Cybercrime.'],
      ['Activities', 'Founding Father, Phi Mu Delta Temple University chapter.'],
    ],
  },
  skills: [
    ['Programming languages', 'JavaScript, TypeScript, C#, Java, Python, SQL, Luau, HTML, CSS/SASS'],
    ['Additional technologies', 'React, Angular, Ionic, .NET, ASP.NET Core, EF Core, PostgreSQL, Docker, Redux, Node.js, Cypress, Jest, CircleCI, Postman, AWS, Git, Figma, REST APIs, Vercel, Claude Code, Cursor'],
    ['Certifications', 'Project Management (Harvard ManageMentor), Microsoft Technology Associate: Security Fundamentals, Cypress: Web Automation Testing, Modern React with Redux, JavaScript: Understanding the Weird Parts, SASS Workflow (Udemy)'],
  ],
  experience: [
    { head: 'Full Stack Engineer – Excellis Interactive', where: 'King of Prussia, PA · June 2025 – Present', bullets: [
      'Build and ship full-stack CRM applications end to end, turning BRDs and Figma or Vercel designs into .NET APIs and Angular front ends.',
      'Develop cross-platform web and mobile applications with Ionic and Angular on a .NET backend, covering data model and API design through to the responsive UI.',
      'Own ongoing support for 6 legacy codebases: triaging fix requests, debugging production issues, and delivering changes without disrupting live users.',
      'Helped build a suite of AI skills that draft BRDs, review them for gaps, and generate development tickets, cutting the time from business request to sprint-ready work.',
      'Work directly with stakeholders, designers, and developers through sprint planning, code reviews, and daily standups to keep delivery predictable and quality high.',
    ] },
    { head: 'Software Engineer Intern – Suitable.co', where: 'Philadelphia, PA · April 2023 – August 2024', bullets: [
      'Wrote comprehensive Cypress end-to-end and Jest unit tests across the platform, expanding coverage of critical user flows and catching regressions before release.',
      'Converted legacy Angular components into modern React components, modernizing the front-end codebase while preserving existing functionality.',
      'Configured and optimized CircleCI pipelines to streamline builds, including an automated system to rerun failed tests that reduced false failures and improved pipeline reliability.',
      'Built new REST APIs modeled on existing endpoints, using Postman to test requests, validate responses, and document behavior for the team.',
      'Implemented a scheduling system to automatically delete unused AWS resources, reducing monthly cloud spend.',
      'Partnered with senior developers in daily code reviews to design test cases and improve overall code quality.',
    ] },
  ],
  leadership: [
    { head: 'Head of Competitive Operations – Temple University Esports', where: 'Philadelphia, PA · Marvel Rivals Player', bullets: [
      'Directed competitive operations across multiple esports teams, managing game-specific team leads on recruitment, scheduling, and player development.',
      'Organized and hosted a collegiate LAN tournament in Center City Philadelphia, bringing together teams from multiple schools.',
      'Competed on the Marvel Rivals roster that won the 2026 NECC Division II National Championship.',
    ] },
  ],
  projects: [
    { head: 'Movie Club Video – Personal Project', where: 'movieclubvideo.netlify.app · Angular, ASP.NET Core, PostgreSQL', bullets: [
      'Built and deployed a full-stack site for my movie club: Angular front end, ASP.NET Core 10 API, EF Core, and PostgreSQL on Neon.',
      'Implemented cookie auth and role-based permissions with ASP.NET Core Identity, a server-side TMDB integration for 148 films, an admin panel, and 120+ xUnit integration tests running in GitHub Actions CI.',
    ] },
    { head: 'Brainrot Brawl – Personal Project', where: 'Published on Roblox · Luau, Roblox Studio', bullets: [
      'Built and published a multiplayer Roblox arena fighter with 15 fighters, six hazard maps, and AI bots in 46K+ lines of Luau.',
      'Wrote server-authoritative combat and a coin and Robux economy with daily missions and capsule rolls, persisted with DataStores.',
    ] },
    { head: 'ActiveStaysPlanned – Temple University', where: 'Philadelphia, PA · ASP.NET Core MVC, C#', bullets: [
      'Built an Expedia-style booking app with a working checkout, migrating it from Web Forms to ASP.NET Core MVC with a partner.',
    ] },
  ],
}

// The About copy, shared by the frames on the wall and the phone page
export const ABOUT = {
  heading: 'Engineer by day, operator by night',
  intro: 'I’m a full stack engineer at Excellis Interactive and a 2026 graduate of Temple University. I work across the whole stack: .NET APIs, Angular and Ionic front ends, and the AI tooling that takes our team from a business request to sprint-ready tickets.',
  facts: [['Now', 'Full stack engineer, Excellis Interactive'], ['Before', 'Software engineer intern, Suitable'], ['Side quests', 'Movie Club Video and Brainrot Brawl']],
}

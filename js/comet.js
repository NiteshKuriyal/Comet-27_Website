
(() => {
const INLINE_PARTNERS = {"0":"assets/sponsors/01-apple.webp","1":"assets/sponsors/02-lollypop-design.webp","2":"assets/sponsors/03-oil-india.webp","3":"assets/sponsors/04-unstop.webp","4":"assets/sponsors/05-sun-petrochemicals.webp","5":"assets/sponsors/06-vrishvrindaa.webp","6":"assets/sponsors/07-past-collaborator.webp","7":"assets/sponsors/08-jpmc.webp","8":"assets/sponsors/09-bain-company.webp","9":"assets/sponsors/10-k.webp","10":"assets/sponsors/11-iota-water.webp","11":"assets/sponsors/12-etoile.webp","12":"assets/sponsors/13-past-collaborator.webp","13":"assets/sponsors/14-campusx.webp","14":"assets/sponsors/15-easemytrip.webp","15":"assets/sponsors/16-hackerrank.webp","16":"assets/sponsors/17-grant-thornton.webp","17":"assets/sponsors/18-eduvelocity.webp","18":"assets/sponsors/19-zaggle.webp","19":"assets/sponsors/20-flipkart.webp","20":"assets/sponsors/21-nse.webp","21":"assets/sponsors/22-startupnews.webp","22":"assets/sponsors/23-dainik-jagran-josh.webp"};
// ============================================================================
// COMET '27 — Programme, Tracks, Speakers, Creators, Voices, Media & Contacts
// ============================================================================

const EVENT_DATE_ISO = '2027-02-13T00:00:00+05:30';

const HIGHLIGHTS_VIDEO_URL = 'https://comet.iitr.ac.in/videos/video.mp4';

const IITR_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.713837004627!2d77.89367587524584!3d29.863116375005938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb3650bfe3dc3%3A0x49d134d1eda3907!2sIIT%20Roorkee!5e0!3m2!1sen!2sin!4v1708876543210!5m2!1sen!2sin';

const CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'sessions', label: 'Sessions & Workshops' },
  { id: 'fun', label: 'Networking & Fun' },
];

const EVENTS = [
  {
    id: 0,
    name: 'CodeClash',
    category: 'competitions',
    kind: 'AI / ML Hackathon',
    image: "assets/events/codeclash.webp",
    roles: ['AI / ML Engineer', 'Systems Builder'],
    interests: ['ai', 'startups'],
    lead: 'Build a working AI or machine learning solution to a real problem.',
    detail:
      'In COMET’s flagship build challenge, teams design, build and present a working solution to industry judges. The problem and format evolve with developments in AI and machine learning. Learn from mentors, work under pressure and show the judges your creativity, technical depth and real-world impact.',
  },
  {
    id: 1,
    name: 'Minds in Motion',
    category: 'competitions',
    kind: 'Product Case Competition',
    image: "assets/events/minds-in-motion.webp",
    roles: ['Product Manager', 'UX Strategist'],
    interests: ['product', 'startups'],
    lead: 'Think like a product manager and turn a user problem into a product strategy.',
    detail:
      'Teams investigate what users need, identify a core friction point and design something people would actually use. Each round takes you closer to a crisp product strategy. Judges look for sharp thinking and a compelling story about the trade-offs behind your product.',
  },
  {
    id: 2,
    name: 'Consultism',
    category: 'competitions',
    kind: 'Consulting Case Competition',
    image: "assets/events/consultism.webp",
    roles: ['Strategy Consultant', 'Business Analyst'],
    interests: ['consulting', 'product'],
    lead: 'Use data and market insights to solve a boardroom business case.',
    detail:
      'Step into the shoes of a management consultant. Your team breaks a complex business problem into structured hypotheses, analyses real evidence and presents practical recommendations clear enough for a boardroom.',
  },
  {
    id: 3,
    name: 'Fish Tank',
    category: 'competitions',
    kind: 'Entrepreneurship Pitch',
    image: "assets/events/fish-tank.webp",
    roles: ['Founder', 'Venture Analyst'],
    interests: ['startups', 'product', 'consulting'],
    lead: 'Pitch your venture to experienced founders and investors.',
    detail:
      'Student founders and aspiring entrepreneurs take the stage as a team. Explain your idea, defend your unit economics and business model, and answer sharp questions from the investor panel. Use candid feedback to test your assumptions and decide what to build next.',
  },
  {
    id: 4,
    name: 'Promptverse',
    category: 'competitions',
    kind: 'Vibe · AI Build Challenge',
    image: "assets/events/promptverse.webp",
    roles: ['AI Prototyper', 'Creative Technologist'],
    interests: ['ai', 'media', 'product'],
    lead: 'Use prompts and AI tools to ship an interactive idea at light speed.',
    detail:
      'Builders, designers and curious first-timers experiment with prompting and AI-powered design and development tools. Creativity counts as much as code — the format stays flexible so participants can test the newest ways of building with AI.',
  },
  {
    id: 5,
    name: 'Finquest',
    category: 'competitions',
    kind: 'Finance Competition',
    image: "assets/events/finquest.webp",
    roles: ['Quant / Finance', 'Investment Analyst'],
    interests: ['consulting'],
    lead: 'Make high-stakes financial decisions using market data and business numbers.',
    detail:
      'Work through realistic scenarios involving markets, valuations, investments and corporate strategy. Each challenge tests your analytical rigour, risk judgement and decision-making across investing, corporate finance and fintech.',
  },
  {
    id: 6,
    name: 'Keynote Sessions',
    category: 'sessions',
    kind: 'Industry Talks',
    image: "assets/events/keynote-sessions.webp",
    roles: ['Tech & Policy', 'R&D Leadership'],
    interests: ['ai', 'consulting', 'product', 'startups'],
    lead: 'Meet leaders from industry, public service and frontier research.',
    detail:
      'Speakers share their real career trajectories, inflection points and lessons from the field. Each talk concludes with an open Q&A. Past editions have featured leaders from ONGC, Microsoft and L&T Technology Services, alongside civil servants and changemakers.',
  },
  {
    id: 7,
    name: 'Founders Panel',
    category: 'sessions',
    kind: 'Entrepreneurship Panel',
    image: "assets/events/founders-panel.webp",
    roles: ['Startup Founder', 'Operator'],
    interests: ['startups', 'product'],
    lead: 'Ask entrepreneurs about the real decisions behind scaling companies.',
    detail:
      'Founders unpack starting from zero, navigating setbacks, raising capital and assembling high-conviction teams. Bring your unfiltered questions about the practical choices that shape a company in its earliest years.',
  },
  {
    id: 8,
    name: 'Creator’s Conclave',
    category: 'sessions',
    kind: 'Creators & Media Panel',
    image: "assets/events/creators-conclave.webp",
    roles: ['Digital Creator', 'Brand Storyteller'],
    interests: ['media', 'startups'],
    lead: 'Hear how creators built audiences and turned creative work into a profession.',
    detail:
      'Creators and digital storytellers share how they discovered their voice, sustained momentum and built independent careers through content. Previous editions featured Prajakta Koli, Karunesh Talwar, Madhur Virli and Iqlipse Nova.',
  },
  {
    id: 9,
    name: 'Workshops',
    category: 'sessions',
    kind: 'Hands-on Learning',
    image: "assets/events/workshops.webp",
    roles: ['Practitioner Skills', 'Cross-Domain'],
    interests: ['ai', 'product', 'consulting', 'media'],
    lead: 'Practise real industry workflows guided directly by working professionals.',
    detail:
      'Practitioners and subject experts lead intensive sessions built around real datasets, live tools, guided exercises and direct feedback. Last year’s edition hosted 20 workshops — COMET ’27 doubles down on practical skills you can apply immediately.',
  },
  {
    id: 10,
    name: 'ConnectX',
    category: 'fun',
    kind: 'Curated Networking',
    image: "assets/events/connectx.webp",
    roles: ['Mentorship', 'Alumni Network'],
    interests: ['community', 'startups', 'product', 'consulting', 'media', 'ai'],
    lead: 'Meet students, speakers, professionals and alumni away from the stage.',
    detail:
      'Skip the stiff auditorium Q&A. Talk candidly about career paths, trade ideas and connect with potential mentors, collaborators and peers you will stay in touch with long after COMET wraps.',
  },
  {
    id: 11,
    name: 'Escape Room',
    category: 'fun',
    kind: 'Team Puzzle Challenge',
    image: "assets/events/escape-room.webp",
    roles: ['Team Dynamics', 'Rapid Problem Solving'],
    interests: ['community'],
    lead: 'Crack interconnected clues with your squad before the countdown hits zero.',
    detail:
      'Step inside a themed challenge room, decode clues and race the clock together. High energy, sharp teamwork and a cool head under pressure — the ultimate palate cleanser between case rounds.',
  },
];

EVENTS.push({id:12,name:'COMET MUN',category:'competitions',kind:'Model United Nations · Debate & Diplomacy',image:'assets/events/comet-mun.webp',roles:['Delegate','Diplomat'],interests:['diplomacy','community'],lead:'Represent a nation, debate pressing issues and negotiate a resolution.',detail:'COMET MUN brings global diplomacy to campus. Research your position, build alliances and make a persuasive case in committee. Listen to other delegates and find common ground as you draft resolutions together. First-time and experienced delegates are welcome.'})
EVENTS.splice(1,0,EVENTS.pop())
// Optimized remote image helper via comet.iitr.ac.in Next.js image optimizer (fast, smooth scrolling!)
const optImg = (path, w = 640) =>
  `https://comet.iitr.ac.in/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=75`;

// Real Previous Exclusive Speakers & Creator's Conclave from comet.iitr.ac.in
const SPEAKERS = [
  {
    name: 'Divya Bhatt',
    role: 'Chief Business Officer @ L&T Technology Services',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/Divya Bhatt.JPG', 640),
  },
  {
    name: 'Vishal Singhvi',
    role: 'Director Gen AI @ Microsoft',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/vishal.JPG', 640),
  },
  {
    name: 'Raj Vikramaditya',
    role: 'DSA Expert @ Google · YouTuber',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/Raj.JPG', 640),
  },
  {
    name: 'Pankaj Kumar',
    role: 'Director (Production) @ ONGC',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/Pankaj.jpg', 640),
  },
  {
    name: 'Bimal Unnikrishnan',
    role: 'Showrunner @ Shark Tank India',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/bimal.png', 640),
  },
  {
    name: 'Abhishek Choudhary',
    role: 'Product & Service Delivery Manager @ SLB',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/abhishek.JPG', 640),
  },
  {
    name: 'Chaitanya Sharma',
    role: 'Actor & Rapper',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/Chaitanya Sharma.JPG', 640),
  },
  {
    name: 'Saloni Khanna',
    role: 'UPSC Mentor',
    group: 'exclusive',
    photo: optImg('/speakers/exclusive speakers/Saloni.JPG', 640),
  },
  {
    name: 'Prajakta Koli',
    role: 'Actor, Influencer & Writer',
    group: 'creators',
    photo: optImg('/speakers/creator/Prajakta.JPG', 640),
  },
  {
    name: 'Karunesh Talwar',
    role: 'Stand-Up Comedian',
    group: 'creators',
    photo: optImg('/speakers/creator/Karunesh.JPG', 640),
  },
  {
    name: 'Madhur Virli',
    role: 'Stand-Up Comedian',
    group: 'creators',
    photo: optImg('/speakers/creator/Madhur.JPG', 640),
  },
  {
    name: 'Iqlipse Nova',
    role: 'Musician & Digital Creator',
    group: 'creators',
    photo: optImg('/speakers/creator/iqlipse.jpg', 640),
  },
];

// Compact 4 Featured Memories beside the Stellar Highlights Aftermovie
const PAST_MEMORIES = [
  {
    title: 'Creators’ Conclave',
    caption: 'Prajakta Koli on stage with a packed IIT Roorkee auditorium',
    tag: 'Conclave',
    image: optImg('/speakers/creator/Prajakta.JPG', 640),
  },
  {
    title: 'Generative AI Keynote',
    caption: 'Vishal Singhvi (Microsoft) discussing Gen AI careers & frontiers',
    tag: 'Keynote',
    image: optImg('/speakers/exclusive speakers/vishal.JPG', 640),
  },
  {
    title: 'Unfiltered Stories',
    caption: 'Karunesh Talwar lighting up the evening conclave at campus',
    tag: 'Memories',
    image: optImg('/speakers/creator/Karunesh.JPG', 640),
  },
  {
    title: 'Tech & Creator Energy',
    caption: 'Raj Vikramaditya (Striver) breaking down engineering growth',
    tag: 'Session',
    image: optImg('/speakers/exclusive speakers/Raj.JPG', 640),
  },
];

// Real Voices of COMET from comet.iitr.ac.in
const VOICES = [
  {
    name: 'Prajakta Koli',
    role: 'Actor, Influencer & Writer',
    photo: optImg('/speakers/creator/Prajakta.JPG', 256),
    quote:
      'The audience at COMET was very warm and interactive. It was lovely talking to students who were curious and expressive. I had a really nice time.',
  },
  {
    name: 'Vishal Singhvi',
    role: 'Director Gen AI @ Microsoft',
    photo: optImg('/speakers/exclusive speakers/vishal.JPG', 256),
    quote:
      'Talking about Generative AI with students at IIT Roorkee through COMET was a great experience. The students were well aware and asked very relevant questions.',
  },
  {
    name: 'Divya Bhatt',
    role: 'CBO @ L&T Technology Services',
    photo: optImg('/speakers/exclusive speakers/Divya Bhatt.JPG', 256),
    quote:
      'Returning to IIT Roorkee and speaking at COMET was incredibly special for me. Interacting with students from my own alma mater brought back wonderful memories.',
  },
  {
    name: 'Bimal Unnikrishnan',
    role: 'Showrunner @ Shark Tank India',
    photo: optImg('/speakers/exclusive speakers/bimal.png', 256),
    quote:
      'The session at COMET was filled with insightful questions and thoughtful discussions around innovation and sustainability. Wishing the team continued success.',
  },
  {
    name: 'Karunesh Talwar',
    role: 'Stand-Up Comedian',
    photo: optImg('/speakers/creator/Karunesh.JPG', 256),
    quote:
      'Really liked the vibe at COMET. The audience was fun and sharp, which made the session enjoyable. Glad to be part of this.',
  },
  {
    name: 'Pankaj Kumar',
    role: 'Director (Production) @ ONGC',
    photo: optImg('/speakers/exclusive speakers/Pankaj.jpg', 256),
    quote:
      'It was really nice interacting with the students at COMET. The curiosity and kind of questions they asked made the session very engaging.',
  },
  {
    name: 'Madhur Virli',
    role: 'Stand-Up Comedian',
    photo: optImg('/speakers/creator/Madhur.JPG', 256),
    quote:
      'Interacting with such an enthusiastic audience at COMET was very refreshing for me. Wishing the team the very best for future editions.',
  },
  {
    name: 'Abhishek Choudhary',
    role: 'Product & Service Delivery Manager @ SLB',
    photo: optImg('/speakers/exclusive speakers/abhishek.JPG', 256),
    quote:
      'It was great to share insights from industry and sustainability initiatives with such an engaged audience. COMET creates meaningful learning spaces.',
  },
  {
    name: 'Chaitanya Sharma',
    role: 'Actor & Rapper',
    photo: optImg('/speakers/exclusive speakers/Chaitanya Sharma.JPG', 256),
    quote:
      'Had a really good interaction with the students at COMET. The energy and openness during the session made it a nice experience.',
  },
  {
    name: 'Saloni Khanna',
    role: 'UPSC Mentor',
    photo: optImg('/speakers/exclusive speakers/Saloni.JPG', 256),
    quote:
      'I truly enjoyed interacting with the students at COMET. Students were open to ideas and very participative throughout the session.',
  },
];

const PARTNER_NAMES = [
  'Apple',
  'Lollypop Design',
  'Oil India',
  'Unstop',
  'Sun Petrochemicals',
  'Vrishvrindaa',
  'Past collaborator',
  'JPMC',
  'Bain & Company',
  'K',
  'IOTA Water',
  'Etoile',
  'Past collaborator',
  'CampusX',
  'EaseMyTrip',
  'HackerRank',
  'Grant Thornton',
  'eduVelocity',
  'Zaggle',
  'Flipkart',
  'NSE',
  'StartupNews',
  'Dainik Jagran Josh',
];

const FAQS = [
  {
    q: 'When and where is COMET ’27?',
    a: 'COMET takes place on 13 and 14 February 2027 at IIT Roorkee, Uttarakhand. Individual campus venues will be published alongside the final schedule.',
  },
  {
    q: 'How do I register for events?',
    a: 'Registration is not open yet. The preview shows the planned form. Event deadlines will appear with the registration links.',
  },
  {
    q: 'Can students from other colleges attend?',
    a: 'Eligibility for each competition and session will be published alongside registration details. Please contact Team COMET before booking travel.',
  },
  {
    q: 'Do I need a pre-formed team?',
    a: 'Team sizes and solo entry rules will be listed on each competition card when registrations go live. Workshops, talks and ConnectX welcome individual attendees.',
  },
  {
    q: 'How can our organisation partner with COMET ’27?',
    a: 'Write to comet_cdc@iitr.ac.in with your organisation name, contact details, and whether you’re interested in hosting a workshop, keynote, competition track, or sponsorship.',
  },
];

const CONTACTS = [
  { name: 'Krish Bari', phone: '+91 89493 82982', tel: '+918949382982' },
  { name: 'Vedansh Singh Gautam', phone: '+91 99354 32605', tel: '+919935432605' },
  { name: 'Bhushan Khodankar', phone: '+91 91468 40340', tel: '+919146840340' },
];

// ============================================================================
// COMET '27 — Choreographed Hero Comet Sky & Frameless 3D Orbiting Comet-Planet
// ============================================================================

function initCometSpace() {
  const hero = document.querySelector('#home');
  const backdrop = document.querySelector('.hero-backdrop');
  const skyCanvas = document.querySelector('#comet-canvas');
  const planetCanvas = document.querySelector('#planet-canvas');

  if (!hero || !skyCanvas || !planetCanvas) return;

  const sctx = skyCanvas.getContext('2d');
  const pctx = planetCanvas.getContext('2d');

  let W = 0;
  let H = 0;
  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  let t = 0;
  let prev = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const { cos, sin, random: rand, PI } = Math;
  const TAU = PI * 2;

  const stars = Array.from({ length: 190 }, () => ({
    x: rand(),
    y: rand() * 0.82,
    r: 0.5 + rand() * 1.4,
    phase: rand() * TAU,
    depth: 0.35 + rand() * 0.9,
    color: rand() > 0.75 ? '#c7b8ff' : rand() > 0.5 ? '#9ec0ff' : '#ffffff',
  }));

  const comets = [];
  const dust = [];

  function spawnComet(startX, startY, vx, vy, scale = 1, maxLife = 1.65) {
    comets.push({
      x: startX,
      y: startY,
      vx,
      vy,
      scale,
      life: 0,
      maxLife,
      trail: [],
    });
  }

  function spawnAmbientComet(isOpening = false) {
    const startX = W * (isOpening ? 0.92 : 0.62 + rand() * 0.38);
    const startY = H * (isOpening ? 0.06 : 0.02 + rand() * 0.24);
    const speed = isOpening ? 520 : 340 + rand() * 180;
    const angle = isOpening ? 2.58 : 2.48 + (rand() - 0.5) * 0.18;
    spawnComet(
      startX,
      startY,
      cos(angle) * speed,
      sin(angle) * speed,
      isOpening ? 1.45 : 0.9 + rand() * 0.45,
      isOpening ? 1.8 : 1.5 + rand() * 0.8
    );
  }

  function resizeSky() {
    W = hero.clientWidth;
    H = hero.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    skyCanvas.width = Math.max(1, Math.floor(W * dpr));
    skyCanvas.height = Math.max(1, Math.floor(H * dpr));
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  new ResizeObserver(resizeSky).observe(hero);
  resizeSky();

  let lastDustTime = 0;
  hero.addEventListener('pointermove', (e) => {
    const rect = hero.getBoundingClientRect();
    const px = e.clientX - rect.left;mx=px/W-.5;my=(e.clientY-rect.top)/H-.5;
    const py = e.clientY - rect.top;

    const now = performance.now();
    if (!reducedMotion && now - lastDustTime > 36 && dust.length < 44) {
      lastDustTime = now;
      dust.push({
        x: px + (rand() - 0.5) * 6,
        y: py + (rand() - 0.5) * 6,
        vx: (rand() - 0.5) * 18,
        vy: -8 - rand() * 14,
        r: 0.9 + rand() * 1.4,
        life: 0,
        maxLife: 0.72 + rand() * 0.48,
      });
    }
  });

  hero.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    const rect = hero.getBoundingClientRect();
    const px = e.clientX - rect.left;mx=px/W-.5;my=(e.clientY-rect.top)/H-.5;
    const py = e.clientY - rect.top;
    const angle = 2.48 + (rand() - 0.5) * 0.25;
    const speed = 430 + rand() * 120;
    spawnComet(px, py, cos(angle) * speed, sin(angle) * speed, 1.18);
  });

  // Dramatic opening comet shortly after load
  let openingFired = false;
  let nextAmbient = 3.8;

  function drawSky(dt) {
    sctx.clearRect(0, 0, W, H);
    sx += (mx - sx) * 0.05;
    sy += (my - sy) * 0.05;

    if (!openingFired && t > 0.25 && W > 0) {
      openingFired = true;
      spawnAmbientComet(true);
    }

    // Fade-in starfield gently over the first 1.2s
    const introAlpha = Math.min(1, t / 1.1);

    for (const st of stars) {
      const x = st.x * W - sx * 26 * st.depth;
      const y = st.y * H - sy * 16 * st.depth;
      const alpha = (0.24 + 0.56 * (0.5 + 0.5 * sin(t * 1.5 + st.phase))) * introAlpha;
      sctx.globalAlpha = alpha;
      sctx.fillStyle = st.color;
      sctx.beginPath();
      sctx.arc(x, y, st.r, 0, TAU);
      sctx.fill();
    }
    sctx.globalAlpha = 1;

    nextAmbient -= dt;
    if (nextAmbient <= 0) {
      spawnAmbientComet(false);
      nextAmbient = 4.4 + rand() * 3.4;
    }

    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      c.life += dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.trail.unshift({ x: c.x, y: c.y });
      if (c.trail.length > 28) c.trail.pop();

      const progress = c.life / c.maxLife;
      const env = sin(Math.min(1, progress) * PI);

      if (c.trail.length > 1) {
        const tail = c.trail[c.trail.length - 1];
        const grad = sctx.createLinearGradient(c.x, c.y, tail.x, tail.y);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.96 * env})`);
        grad.addColorStop(0.22, `rgba(195, 130, 255, ${0.75 * env})`);
        grad.addColorStop(0.55, `rgba(92, 136, 255, ${0.34 * env})`);
        grad.addColorStop(1, 'rgba(92, 136, 255, 0)');

        sctx.strokeStyle = grad;
        sctx.lineWidth = 2.6 * c.scale;
        sctx.lineCap = 'round';
        sctx.beginPath();
        sctx.moveTo(c.x, c.y);
        sctx.lineTo(tail.x, tail.y);
        sctx.stroke();

        const glow = sctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 18 * c.scale);
        glow.addColorStop(0, `rgba(255, 255, 255, ${0.95 * env})`);
        glow.addColorStop(0.35, `rgba(202, 128, 255, ${0.56 * env})`);
        glow.addColorStop(1, 'rgba(120, 74, 255, 0)');
        sctx.fillStyle = glow;
        sctx.beginPath();
        sctx.arc(c.x, c.y, 18 * c.scale, 0, TAU);
        sctx.fill();
      }

      if (c.life >= c.maxLife) comets.splice(i, 1);
    }

    for (let i = dust.length - 1; i >= 0; i--) {
      const d = dust[i];
      d.life += dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      const alpha = Math.max(0, 1 - d.life / d.maxLife) * 0.55;
      sctx.globalAlpha = alpha;
      sctx.fillStyle = '#d9c6ff';
      sctx.beginPath();
      sctx.arc(d.x, d.y, d.r, 0, TAU);
      sctx.fill();
      if (d.life >= d.maxLife) dust.splice(i, 1);
    }
    sctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Frameless 3D Ringed Particle Planet + Orbiting Comet
  // --------------------------------------------------------------------------
  let spin = 0;
  let pitch = 0.34;
  let drag = null;

  planetCanvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY };
    planetCanvas.setPointerCapture(e.pointerId);
  });

  planetCanvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    spin += (e.clientX - drag.x) * 0.01;
    pitch = Math.max(-1.15, Math.min(1.15, pitch + (e.clientY - drag.y) * 0.008));
    drag = { x: e.clientX, y: e.clientY };
    if(reducedMotion)drawPlanet();
  });

  planetCanvas.addEventListener('lostpointercapture', () => {
    drag = null;
  });

  planetCanvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      spin += e.key === 'ArrowLeft' ? -0.22 : 0.22;
      drawPlanet();
    }
  });

  const PW = 760;
  const PH = 650;
  planetCanvas.width = PW;
  planetCanvas.height = PH;

  const spherePts = Array.from({ length: 6800 }, (_, i) => {
    const b = 1 - (2 * i) / 6800;
    const a = i * 2.399963;
    const w = Math.sqrt(1 - b * b);
    const p = sin(a * 5 + 8 * b) + sin(18 * b + sin(a * 4) * 1.8);
    return [a, b, w, p];
  });

  function project(X, Y, Z, ca, sa) {
    const j = Y * ca - Z * sa;
    const z = Z * ca + Y * sa;
    const f = 185 / (1 - z * 0.16);
    return {
      x: PW / 2 + (X * 0.93 + j * 0.35) * f,
      y: PH / 2 + (j * 0.93 - X * 0.35) * f,
      z,
      j,
      f,
    };
  }

  function drawPlanet() {
    pctx.clearRect(0, 0, PW, PH);
    const ca = cos(pitch);
    const sa = sin(pitch);

    for (let i = 0; i < spherePts.length + 2000; i++) {
      let X, Y, Z, k;
      if (i < spherePts.length) {
        const [a, b, w, p] = spherePts[i];
        k = p;
        X = cos(a + spin) * w;
        Y = b;
        Z = sin(a + spin) * w;
      } else {
        const a = i * 2.39996 + spin * 1.1;
        const d = 1.42 + 0.26 * sin(i * 311);
        X = d * cos(a);
        Z = d * sin(a);
        Y = 0.02 * sin(i);
        k = 1;
      }

      const pt = project(X, Y, Z, ca, sa);
      if (i >= spherePts.length && pt.z < 0 && (X * X + pt.j * pt.j) * pt.f * pt.f < 36000) continue;

      pctx.globalAlpha = Math.min(0.95, Math.max(0.08, 0.34 + pt.z * 0.28 + k * 0.16));
      pctx.fillStyle = k > 0.9 ? '#f2e6ff' : k > 0 ? '#a46bff' : '#587eff';
      const sz = 2.0 + pt.z * 0.85;
      pctx.fillRect(pt.x, pt.y, sz, sz);
    }

    const cometAngle = t * 0.65 + spin;
    for (let s = 24; s >= 0; s--) {
      const a = cometAngle - s * 0.045;
      const rad = 1.72;
      const X = cos(a) * rad;
      const Z = sin(a) * rad;
      const Y = sin(a) * 0.28;
      const pt = project(X, Y, Z, ca, sa);
      const frac = 1 - s / 24;
      pctx.globalAlpha = frac * frac * (pt.z > -0.2 ? 0.95 : 0.32);
      pctx.fillStyle = s < 3 ? '#ffffff' : s < 10 ? '#d88cff' : '#5e88ff';
      pctx.beginPath();
      pctx.arc(pt.x, pt.y, 1.2 + frac * 4.4, 0, TAU);
      pctx.fill();
    }
    pctx.globalAlpha = 1;
  }

  function loop(now) {
    if (reducedMotion) return;
    requestAnimationFrame(loop);
    if (now - prev < 22 || document.documentElement.classList.contains('loading')) return;
    const fraction=Math.min(1,scrollY/H)
    backdrop.style.translate=(sx*14)+'px '+(sy*10+fraction*H*.18)+'px'
    backdrop.style.scale=1.025+fraction*.18
    hero.querySelector('.hero-content').style.translate='0 '+(fraction*H*.14)+'px'
    hero.querySelector('.hero-content').style.opacity=Math.max(0,1-fraction*1.6)

    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    t += dt;

    if (window.scrollY < H + 150) drawSky(dt);

    const pRect = planetCanvas.getBoundingClientRect();
    if (pRect.top < window.innerHeight && pRect.bottom > 0) {
      if (!drag) spin += dt * 0.16;
      drawPlanet();
    }
  }

  window.addEventListener('resize', resizeSky);
  drawSky(0.016);
  drawPlanet();
  if (!reducedMotion) {
    prev = performance.now();
    requestAnimationFrame(loop);
  }
}

// ============================================================================
// COMET '27 — Main Interactive Controller
// ============================================================================

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* --------------------------------------------------------------------------
   Toast
   -------------------------------------------------------------------------- */
let toastId = null;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastId);
  toastId = setTimeout(() => el.classList.remove('show'), 2600);
}

/* --------------------------------------------------------------------------
   Header Scroll Veil, Scroll Spy & Mobile Drawer
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = $('#site-header');
  const navLinks = $$('#main-nav a');
  const menuBtn = $('#menu-btn');
  const drawer = $('#mobile-drawer');

  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!drawer.classList.contains('open'));
  });

  drawer.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !menuBtn.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  function onScroll(){header.classList.toggle('scrolled',scrollY>36)}
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   Inline Countdown
   -------------------------------------------------------------------------- */
function initCountdown() {
  const el = $('#hero-countdown');
  if (!el) return;
  const target = new Date(EVENT_DATE_ISO).getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
  }

  tick();
  setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   Modals: Register / Sign In, Save Date, Event Details, Photo Lightbox
   -------------------------------------------------------------------------- */
const modal = $('#modal');
const modalBody = $('#modal-body');

function openRegisterModal(mode = 'register') {
  const isReg = mode === 'register';
  modalBody.scrollTop = 0;
  modalBody.innerHTML = `
    <span class="eyebrow">COMET ’27 · IIT Roorkee</span>
    <h2 class="modal-h" id="modal-title">${isReg ? 'Register for COMET ’27' : 'Sign in to your pass'}</h2>
    <div class="auth-tabs" role="group" aria-label="Account options">
      <button type="button" class="auth-tab ${isReg ? 'active' : ''}" aria-pressed="${isReg}" data-auth="register">Register</button>
      <button type="button" class="auth-tab ${!isReg ? 'active' : ''}" aria-pressed="${!isReg}" data-auth="signin">Sign In</button>
    </div>
    <p class="modal-p">Preview only. Registration has not opened. No accounts or passes are issued.</p><form class="reg-form" id="reg-form" autocomplete="off">
      ${
        isReg
          ? `
        <div class="reg-grid-2">
          <div class="reg-field">
            <label for="reg-name">Full Name</label>
            <input disabled id="reg-name" type="text" required placeholder="Your full name" />
          </div>
          <div class="reg-field">
            <label for="reg-phone">Phone Number</label>
            <input disabled id="reg-phone" type="tel" required placeholder="+91 98765 43210" />
          </div>
        </div>
      `
          : ''
      }
      <div class="reg-field">
        <label for="reg-email">Email Address</label>
        <input disabled id="reg-email" type="email" required placeholder="you@iitr.ac.in" />
      </div>
      <div class="reg-grid-2">
        <div class="reg-field">
          <label for="reg-pass">Password</label>
          <input disabled id="reg-pass" type="password" required placeholder="••••••••" />
        </div>
        ${
          isReg
            ? `
          <div class="reg-field">
            <label for="reg-ref">Referral Code (optional)</label>
            <input disabled id="reg-ref" type="text" placeholder="COMET27" />
          </div>
        `
            : '<div></div>'
        }
      </div>
      <div class="modal-foot" style="margin-top:8px">
        <button type="button" class="btn btn-white" id="saveInstead">Save the date</button>
      </div>
    </form>
  `;

  $$('[data-auth]', modalBody).forEach((btn) => {
    btn.addEventListener('click', () => {openRegisterModal(btn.dataset.auth);modalBody.querySelector('.auth-tab.active').focus({preventScroll:true})});
  });

  $('#saveInstead').onclick=openSaveDate;
  if (!modal.open) modal.showModal();
}

function openSaveDate(e) {
  if (e) e.preventDefault();
  modalBody.scrollTop = 0;
  modalBody.innerHTML = `
    <span class="eyebrow">Save the date</span>
    <h2 class="modal-h" id="modal-title">COMET ’27 · IIT Roorkee</h2>
    <p class="modal-p">
      13–14 February 2027 · Two full days of competitions, hands-on workshops, talks and networking hosted by the Career Development Cell.
    </p>
    <div class="modal-foot">
      <a class="btn btn-white btn-sm" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=COMET+%E2%80%9927+%7C+IIT+Roorkee&dates=20270213/20270215&location=IIT+Roorkee%2C+Uttarakhand%2C+India&details=IIT+Roorkee%E2%80%99s+Annual+Career+Odyssey+by+the+Career+Development+Cell." target="_blank" rel="noopener">
        Add to Google Calendar
      </a>
      <a class="btn btn-ghost btn-sm" href="assets/calendar/comet-2027.ics" download="COMET27-IIT-Roorkee.ics">
        Download .ics
      </a>
    </div>
  `;
  if(!modal.open) modal.showModal();
}

function openEvent(id) {
  const ev = EVENTS.find((item) => item.id === id);
  if (!ev) return;
  const filtered=[...document.querySelectorAll('#events-grid article')].map(c=>Number(c.dataset.eventId))
  const ids=filtered.includes(id)?filtered:EVENTS.map(e=>e.id)
  const p=ids.indexOf(id)
  const prevId=ids[(p+ids.length-1)%ids.length],nextId=ids[(p+1)%ids.length]
  const subject = encodeURIComponent(`COMET ’27 — ${ev.name}`);

  modalBody.scrollTop = 0;
  modalBody.innerHTML = `
    <img class="modal-img" src="${ev.image}" alt="${ev.name}" />
    <span class="eyebrow">${ev.kind} · Try: ${ev.roles.join(' / ')}</span>
    <h2 class="modal-h" id="modal-title">${ev.name}</h2>
    <p class="modal-p"><strong style="color:#fff;font-weight:500">${ev.lead}</strong></p>
    <p class="modal-p">${ev.detail}</p>
    <div class="modal-foot">
      <a class="btn btn-white btn-sm" href="mailto:comet_cdc@iitr.ac.in?subject=${subject}">
        Ask Team COMET
      </a>
      <div style="display:${ids.length>1?'flex':'none'};gap:8px">
        <button type="button" class="btn btn-ghost btn-sm" data-ev-jump="${prevId}">Prev</button>
        <button type="button" class="btn btn-ghost btn-sm" data-ev-jump="${nextId}">Next</button>
      </div>
    </div>
  `;

  modal.scrollTop=0; modalBody.scrollTop=0;
  $$('[data-ev-jump]', modalBody).forEach((btn) => {
    btn.addEventListener('click', () => openEvent(Number(btn.dataset.evJump)));
  });

  if (!modal.open) modal.showModal();
}

function openMemoryLightbox(idx) {
  const item = PAST_MEMORIES[idx];
  if (!item) return;
  const prev = (idx - 1 + PAST_MEMORIES.length) % PAST_MEMORIES.length;
  const next = (idx + 1) % PAST_MEMORIES.length;

  modalBody.scrollTop = 0;
  modalBody.innerHTML = `
    <img class="modal-lightbox-img" src="${item.image}" alt="${item.title}" />
    <span class="eyebrow">${item.tag} · Past Memories</span>
    <h2 class="modal-h" id="modal-title">${item.title}</h2>
    <p class="modal-p">${item.caption}</p>
    <div class="modal-foot">
      <span style="font-size:0.82rem;color:var(--ink-3)">${idx + 1} / ${PAST_MEMORIES.length}</span>
      <div style="display:${PAST_MEMORIES.length>1?'flex':'none'};gap:8px">
        <button type="button" class="btn btn-ghost btn-sm" data-mem-jump="${prev}">Prev</button>
        <button type="button" class="btn btn-ghost btn-sm" data-mem-jump="${next}">Next</button>
      </div>
    </div>
  `;

  $$('[data-mem-jump]', modalBody).forEach((btn) => {
    btn.addEventListener('click', () => openMemoryLightbox(Number(btn.dataset.memJump)));
  });

  if (!modal.open) modal.showModal();
}

function initModals() {
  $('#modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    const r = modal.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (e.target === modal && !inside) modal.close();
  });

  $$('.js-save-date').forEach((el) => el.addEventListener('click', openSaveDate));
  $$('.js-register').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openRegisterModal('register');
    })
  );
}

/* --------------------------------------------------------------------------
   Events Explorer — Zero Scroll-Jump + True In-Place Append for "View More"
   -------------------------------------------------------------------------- */
function initEvents() {
  const filterControls = $('#filter-controls');
  const catWrap = $('#cat-pills');
  const grid = $('#events-grid');
  const moreWrap = $('#events-more-wrap');
  const moreBtn = $('#events-more-btn');

  let activeCat = new URLSearchParams(location.search).get('category')||'all';if(!CATEGORIES.some(c=>c.id===activeCat))activeCat='all';
  let showAll = false;

  function twoRowLimit() {
    if (window.innerWidth > 1024) return 6;
    return 4;
  }

  catWrap.innerHTML =
    `<span class="pill-label">Category</span>` +
    CATEGORIES.map((c) => `<button type="button" class="pill" data-cat="${c.id}">${c.label}</button>`).join('');

  function syncPillStates() {
    $$('[data-cat]', catWrap).forEach((btn) => {
      const isOn = btn.dataset.cat === activeCat;
      btn.classList.toggle('active', isOn);
      btn.setAttribute('aria-pressed', String(isOn));
    });
  }

  function createEventCard(ev, animateIn = false) {
    const card = document.createElement('article');
    card.className = `event-card${animateIn ? ' card-enter' : ''}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Read about ${ev.name}`);
    card.dataset.eventId = String(ev.id);
    card.innerHTML = `
      <div class="card-img">
        <img src="${ev.image}" alt="${ev.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <span class="card-meta">${ev.kind}</span>
        <h3 class="card-title">${ev.name}</h3>
        <p class="card-desc">${ev.lead}</p>
        <div class="card-roles">
          <span>${ev.roles.join(' · ')}</span>
          <span aria-hidden="true" class="card-arrow"></span>
        </div>
      </div>
    `;
    const open = () => openEvent(ev.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
    return card;
  }

  function updateMoreButton(isAllMode, totalCount, limit) {
    if (isAllMode && totalCount > limit) {
      moreWrap.hidden = false;
      const remaining = totalCount - limit;
      moreBtn.textContent = showAll ? 'Show less ↑' : `View more events (+${remaining}) ↓`;
    } else {
      moreWrap.hidden = true;
    }
  }

  function renderCards(lockScroll = false) {
    const scrollBefore = window.scrollY;
    const anchorTopBefore = filterControls.getBoundingClientRect().top;

    let items = EVENTS;
      if (activeCat !== 'all') items = EVENTS.filter((ev) => ev.category === activeCat);

    const limit = twoRowLimit();
    const visibleItems = items;

    grid.replaceChildren(...visibleItems.map((ev) => createEventCard(ev, false)));
    moreWrap.hidden=true;

    if (lockScroll) {
      const drift = filterControls.getBoundingClientRect().top - anchorTopBefore;
      if (Math.abs(drift) > 0.5) {
        window.scrollTo({ top: scrollBefore + drift, behavior: 'instant' });
      } else if (Math.abs(window.scrollY - scrollBefore) > 0.5) {
        window.scrollTo({ top: scrollBefore, behavior: 'instant' });
      }
    }
  }

  // Clicking "View more events" appends new cards right in place — NEVER jumps back to top!
  moreBtn.addEventListener('click', () => {
    const savedY = window.scrollY;
    const limit = twoRowLimit();
    moreBtn.blur();

    if (!showAll) {
      showAll = true;
      const extraCards = EVENTS.slice(limit).map((ev) => createEventCard(ev, true));
      grid.append(...extraCards);
      updateMoreButton(true, EVENTS.length, limit);
      window.scrollTo({ top: savedY, behavior: 'instant' });
    } else {
      showAll = false;
      while (grid.children.length > limit) {
        grid.lastElementChild.remove();
      }
      updateMoreButton(true, EVENTS.length, limit);
      // Keep user cleanly anchored near the end of row 2 rather than stranded far below
      const gridBottom = grid.getBoundingClientRect().bottom + window.scrollY;
      const targetY = Math.min(savedY, Math.max(0, gridBottom - window.innerHeight + 140));
      window.scrollTo({ top: targetY, behavior: 'instant' });
    }
  });

  $$('[data-cat]', catWrap).forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      showAll = false;
      syncPillStates();
      renderCards(true);
    });
  });

  $$('[data-jump-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      activeCat = link.dataset.jumpCat;
      showAll = false;
      syncPillStates();
      renderCards(false);
    });
  });

  syncPillStates();
  renderCards(false);
}

/* --------------------------------------------------------------------------
   Previous Exclusive Speakers & Creators' Conclave
   -------------------------------------------------------------------------- */
function initSpeakers() {
  const grid = $('#speakers-grid');
  const tabs = $$('[data-sp-tab]');
  if (!grid) return;

  let activeTab = 'exclusive';

  function renderSpeakers(lockScroll = false) {
    const savedY = window.scrollY;
    const items = activeTab === 'all' ? SPEAKERS : SPEAKERS.filter((s) => s.group === activeTab);
    grid.innerHTML = items
      .map(
        (s) => `
      <article class="speaker-card" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View ${s.name}">
        <img src="${s.photo}" alt="${s.name}" loading="lazy" decoding="async" />
        <div class="speaker-overlay">
          <span class="speaker-badge">${s.group === 'creators' ? 'Creators’ Conclave' : 'Exclusive Speaker'}</span>
          <h3>${s.name}</h3>
          <p>${s.role}</p>
        </div>
      </article>
    `
      )
      .join('');

    tabs.forEach(t => t.setAttribute('aria-pressed',String(t.classList.toggle('active', t.dataset.spTab === activeTab))));
    if (lockScroll) window.scrollTo({ top: savedY, behavior: 'instant' });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.spTab;
      renderSpeakers(true);
    });
  });

  renderSpeakers(false);
}

/* --------------------------------------------------------------------------
   Combined Stellar Highlights Film + Past Memories Bento
   -------------------------------------------------------------------------- */
function initHighlightsAndMemories() {
  const video = $('#highlights-video');
  const muteBtn = $('#vid-mute');
  const playBtn = $('#vid-play');
  const fsBtn = $('#vid-fs');

  if (video) {
    video.src = HIGHLIGHTS_VIDEO_URL;
    let userPaused=false
    new IntersectionObserver(([e])=>{if(e.isIntersecting&&!userPaused)video.play().catch(()=>{});else video.pause()},{threshold:.25}).observe(video)
    video.onplay=()=>playBtn.textContent='Pause'
    video.onpause=()=>playBtn.textContent='Play'


    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      muteBtn.textContent = video.muted ? 'Unmute' : 'Mute';
    });

    playBtn.addEventListener('click', () => {
      userPaused=!video.paused; if (video.paused) {
        video.play().catch(() => {});
        playBtn.textContent = 'Pause';
      } else {
        video.pause();
        playBtn.textContent = 'Play';
      }
    });

    fsBtn.addEventListener('click', () => {
      if (video.requestFullscreen) video.requestFullscreen();
    });
  }

  const sideWrap = $('#memories-side');
  if (!sideWrap) return;

  sideWrap.innerHTML = PAST_MEMORIES.slice(0, 4)
    .map(
      (item, idx) => `
    <button type="button" class="memory-tile" data-mem-idx="${idx}" aria-label="View ${item.title}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
      <div class="memory-cap">
        <span>${item.tag}</span>
        <strong>${item.title}</strong>
      </div>
    </button>
  `
    )
    .join('');

  $$('[data-mem-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openMemoryLightbox(Number(btn.dataset.memIdx)));
  });
}

/* --------------------------------------------------------------------------
   Voices of COMET Marquee
   -------------------------------------------------------------------------- */
function initVoices() {
  const wrap = $('#voices-marquee');
  if (!wrap) return;

  const cards = VOICES.map(
    (v) => `
    <article class="voice-card">
      <p class="voice-quote">“${v.quote}”</p>
      <div class="voice-author">
        <img class="voice-avatar" src="${v.photo}" alt="${v.name}" loading="lazy" />
        <div>
          <strong>${v.name}</strong>
          <span>${v.role}</span>
        </div>
      </div>
    </article>
  `
  ).join('');

  wrap.innerHTML = `
    <div class="voices-track">
      <div class="voices-set">${cards}</div>
      <div class="voices-set" aria-hidden="true">${cards}</div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   Partners Marquee — Transparent Dark-Mode Logos (White BG Removed)
   -------------------------------------------------------------------------- */
const cleanedLogoCache = new Map();

function stripWhiteBg(src) {
  if (cleanedLogoCache.has(src)) return cleanedLogoCache.get(src);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) return resolve(src);

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        const isNearWhite = (idx) => {
          const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
          if (a < 20) return true;
          const min = Math.min(r, g, b);
          const max = Math.max(r, g, b);
          return min > 210 && max - min < 34;
        };

        let borderCount = 0;
        let borderWhite = 0;
        for (let x = 0; x < w; x++) {
          borderCount += 2;
          if (isNearWhite(x * 4)) borderWhite++;
          if (isNearWhite(((h - 1) * w + x) * 4)) borderWhite++;
        }
        for (let y = 1; y < h - 1; y++) {
          borderCount += 2;
          if (isNearWhite(y * w * 4)) borderWhite++;
          if (isNearWhite((y * w + (w - 1)) * 4)) borderWhite++;
        }

        if (borderWhite / borderCount < 0.35) return resolve(src);

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const pushIfWhite = (px, py) => {
          const p = py * w + px;
          if (visited[p]) return;
          if (isNearWhite(p * 4)) {
            visited[p] = 1;
            queue[tail++] = p;
          }
        };

        for (let x = 0; x < w; x++) {
          pushIfWhite(x, 0);
          pushIfWhite(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          pushIfWhite(0, y);
          pushIfWhite(w - 1, y);
        }

        while (head < tail) {
          const p = queue[head++];
          const px = p % w;
          const py = (p - px) / w;
          if (px > 0) pushIfWhite(px - 1, py);
          if (px < w - 1) pushIfWhite(px + 1, py);
          if (py > 0) pushIfWhite(px, py - 1);
          if (py < h - 1) pushIfWhite(px, py + 1);
        }

        let fgPixels = 0;
        let coloredPixels = 0;
        for (let p = 0; p < w * h; p++) {
          if (visited[p]) continue;
          const idx = p * 4;
          if (d[idx + 3] < 20) continue;
          fgPixels++;
          const max = Math.max(d[idx], d[idx + 1], d[idx + 2]);
          const min = Math.min(d[idx], d[idx + 1], d[idx + 2]);
          if (max - min > 38 && !(min > 225)) coloredPixels++;
        }

        const isSolidBadge = fgPixels > 0 && coloredPixels / fgPixels > 0.55 && fgPixels / (w * h) > 0.42;

        for (let p = 0; p < w * h; p++) {
          const idx = p * 4;
          if (visited[p]) {
            d[idx + 3] = 0;
            continue;
          }
          const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
          if (a < 20) continue;

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max - min;

          if (!isSolidBadge) {
            if (min > 218 && sat < 32) {
              d[idx + 3] = 0;
              continue;
            }
            if (min > 188 && sat < 30) {
              const t = (218 - min) / 30;
              d[idx] = 240;
              d[idx + 1] = 236;
              d[idx + 2] = 255;
              d[idx + 3] = Math.round(a * Math.max(0, Math.min(1, t)));
              continue;
            }
            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
            if (sat < 38 && max < 145) {
              const out = Math.min(255, Math.max(205, Math.round(255 - max * 0.25)));
              d[idx] = out;
              d[idx + 1] = Math.min(255, out - 2);
              d[idx + 2] = 255;
            } else if (luma < 85) {
              const boost = 140 - luma;
              d[idx] = Math.min(255, Math.round(r + boost * 1.15));
              d[idx + 1] = Math.min(255, Math.round(g + boost * 1.15));
              d[idx + 2] = Math.min(255, Math.round(b + boost * 1.3));
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);

        let minX = w, minY = h, maxX = 0, maxY = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (d[(y * w + x) * 4 + 3] > 24) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        if (maxX > minX && maxY > minY) {
          const cw = maxX - minX + 1;
          const ch = maxY - minY + 1;
          const outCanvas = document.createElement('canvas');
          outCanvas.width = cw;
          outCanvas.height = ch;
          outCanvas.getContext('2d').drawImage(canvas, minX, minY, cw, ch, 0, 0, cw, ch);
          return resolve(outCanvas.toDataURL('image/png'));
        }
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  cleanedLogoCache.set(src, promise);
  return promise;
}

function initPartners() {
  const wrap = $('#partner-marquee');
  if (!wrap) return;

  for (let row = 0; row < 2; row++) {
    const items = PARTNER_NAMES.map((name, i) => ({ name, i })).filter(({ i }) => i % 2 === row);
    const set = items
      .map(
        ({ name, i }) => `
        <div class="partner-card" title="${name}">
          <img loading="lazy" data-partner-idx="${i}" src="${INLINE_PARTNERS[i]}" alt="${name}" />
        </div>
      `
      )
      .join('');
    const rowEl = document.createElement('div');
    rowEl.className = 'marquee-row';
    rowEl.innerHTML = `<div class="marquee-set">${set}</div><div class="marquee-set" aria-hidden="true">${set}</div>`;
    wrap.append(rowEl);
  }

  $$('img[data-partner-idx]', wrap).forEach((imgEl) => {
    const orig = INLINE_PARTNERS[Number(imgEl.dataset.partnerIdx)];
    stripWhiteBg(orig).then((cleanedUrl) => {
      if (cleanedUrl && cleanedUrl !== orig) imgEl.src = cleanedUrl;
    });
  });
}

/* --------------------------------------------------------------------------
   FAQs & Revamped Footer (Team COMET + IITR Map)
   -------------------------------------------------------------------------- */
function initFaqAndFooter() {
  if($('#faq-list')) $('#faq-list').innerHTML = FAQS.map(
    (item, idx) => `
    <details name="comet-faq" class="faq-item" ${idx === 0 ? 'open' : ''}>
      <summary>
        <span>${item.q}</span>
        <span class="sign" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z" /></svg>
        </span>
      </summary>
      <div class="faq-body">${item.a}</div>
    </details>
  `
  ).join('');

  $('#team-list').innerHTML = CONTACTS.map(
    (c) => `
    <a class="team-link" href="tel:${c.tel}">
      <strong>${c.name}</strong>
      <span>${c.phone}</span>
    </a>
  `
  ).join('');

  const mapFrame = $('#iitr-map');
  if (mapFrame) mapFrame.src = IITR_MAP_EMBED;
}

/* --------------------------------------------------------------------------
   Scroll Reveal & Quiet Count-Up Numbers
   -------------------------------------------------------------------------- */
function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);

        $$('[data-count]', entry.target).forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const start = performance.now();
          const dur = 1000;
          function frame(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
            if (p < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
      });
    },
    { threshold: 0, rootMargin: "0px 0px 60px" }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Custom COMET Logo Cursor (Hero Section Only)
   -------------------------------------------------------------------------- */
function initHeroCometCursor() {
  const cursorEl = $('#comet-cursor');
  const hero = $('#home');
  if (!cursorEl || !hero || !window.matchMedia('(pointer: fine)').matches) return;

  let lastX = -100;
  let lastY = -100;
  let insideWindow = false;

  function syncCursorState(targetEl) {
    if (!insideWindow || document.querySelector('dialog[open]')) {
      cursorEl.classList.remove('visible', 'interactive');
      return;
    }
    const overHero = Boolean(targetEl && hero.contains(targetEl));
    cursorEl.classList.toggle('visible', overHero);
    cursorEl.classList.toggle(
      'interactive',
      overHero && Boolean(targetEl.closest('a, button'))
    );
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      insideWindow = true;
      lastX = e.clientX;
      lastY = e.clientY;
      cursorEl.style.transform = `translate3d(${lastX - 15}px, ${lastY - 19}px, 0)`;
      syncCursorState(e.target);
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    insideWindow = false;
    cursorEl.classList.remove('visible', 'interactive');
  });

  window.addEventListener(
    'scroll',
    () => {
      if (!insideWindow) return;
      const el = document.elementFromPoint(lastX, lastY);
      syncCursorState(el);
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */initHeader()
initModals()
initFaqAndFooter()
if($('#events-grid'))initEvents()
if($('#home')){
 initCountdown();initCometSpace();initSpeakers();initHighlightsAndMemories();initVoices();initPartners();initHeroCometCursor()
 let index=0
 const deck=$('#deck'), pool=EVENTS.filter(e=>e.category!=='sessions')
 pool.forEach((e,i)=>{
  const card=document.createElement('button')
  card.className='pass'
  card.innerHTML=`<img loading="lazy" src="${e.image}" alt=""><small>${e.kind}</small><strong>${e.name}</strong><span>${e.roles.join(' · ')}</span>`
  card.onclick=()=>{index=i;update();openEvent(e.id)}
  deck.append(card)
 })
 function update(){
  Array.from(deck.children).forEach((c,i)=>{
   let n=(i-index+pool.length)%pool.length
   if(n>pool.length/2)n-=pool.length
   c.style.setProperty('--d',n)
   c.style.setProperty('--a',Math.abs(n))
   c.classList.toggle('current',!n);c.inert=Math.abs(n)>2;c.tabIndex=n?-1:0
   c.style.zIndex=10-Math.abs(n)
  })
 }
 function rotate(step){index=(index+step+pool.length)%pool.length;update()}
 $('#prev').onclick=()=>rotate(-1);$('#next').onclick=()=>rotate(1)
 deck.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){rotate(e.key==='ArrowLeft'?-1:1);deck.children[index].focus({preventScroll:true})}}
 let touch
 deck.ontouchstart=e=>touch=e.touches[0]
 deck.ontouchend=e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY)){if(e.cancelable)e.preventDefault();rotate(dx<0?1:-1)}}
 update()
 const loader=$('#loader')
 let completed=0
 const art=new Image();art.src=getComputedStyle($('.hero-backdrop')).backgroundImage.slice(5,-2)
 const critical=[art.decode(),$('.brand img').decode(),$('.hero-logo img').decode(),document.fonts.ready,new Promise(ok=>document.readyState==='complete'?ok():addEventListener('load',ok,{once:true}))]
 const jobs=critical.map(p=>p.catch(()=>{}).then(()=>{const pc=Math.round(100*++completed/critical.length);$('#progress').style.width=pc+'%';$('#pct').textContent=pc+'%'}))
 Promise.race([Promise.all(jobs),new Promise(done=>setTimeout(done,4500))]).then(()=>{
  $('#progress').style.width='100%';$('#pct').textContent='100%'
  setTimeout(()=>{document.documentElement.classList.remove('loading');loader.classList.add('done');setTimeout(()=>loader.remove(),480)},location.hash?0:450)
 })
 $('#speakers-grid').addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ') && e.target.matches('.speaker-card')){
   e.preventDefault()
   e.target.click()
  }
 })
 $('#speakers-grid').addEventListener('click',e=>{
  const card=e.target.closest('.speaker-card');if(!card)return
  const guest=SPEAKERS.find(s=>s.name===card.querySelector('h3').textContent)
  modalBody.scrollTop=0;modalBody.innerHTML=`<img class="modal-img portrait" src="${guest.photo}" alt=""><span class="eyebrow">Past guest</span><h2 class="modal-h" id="modal-title">${guest.name}</h2><p class="modal-p">${guest.role}</p>`
  modal.showModal()
 })
}
if($('#talks')){
 const talks=$('#talks')
 for(const e of EVENTS.filter(e=>[6,7,8].includes(e.id))){
  const b=document.createElement('button');b.className='event-card reveal';b.innerHTML=`<div class="card-img"><img src="${e.image}" alt=""></div><div class="card-body"><span class="card-meta">${e.kind}</span><h3 class="card-title">${e.name}</h3><p class="card-desc">${e.lead}</p></div>`;b.onclick=()=>openEvent(e.id);talks.append(b)
 }
 $('[data-open]').onclick=()=>openEvent(9)
}
const form=$('#enquiry')
if(form){
 form.elements.subject.value=new URLSearchParams(location.search).get('topic')||''
 if(form.elements.subject.value==='Partnership')form.elements.topic.value='Partnership'
 form.onsubmit=e=>{e.preventDefault();const f=form.elements;location.href='mailto:comet_cdc@iitr.ac.in?subject='+encodeURIComponent(f.topic.value===f.subject.value.trim() ? f.topic.value : '['+f.topic.value+'] '+f.subject.value)+'&body='+encodeURIComponent(f.message.value+'\n\n'+f.visitor.value+'\n'+f.email.value)}
}
for(const el of $$('.speaker-card,.member,.pillar-row,.event-card,.people article,.metric,.faq-item'))el.style.setProperty('--i',Array.from(el.parentNode.children).indexOf(el)%4)
initReveals()
})();

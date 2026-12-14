/* ========================================================================
   SITE CONTENT — edit your text, projects, articles and links here.
   Every section reads from this file.
   ======================================================================== */

export const PROFILE = {
  name: 'Dela',
  role: 'Digital architect, Nicosia',
  location: 'Nicosia, CY',
  locationLong: 'Nicosia, Cyprus',
  timezone: 'Europe/Nicosia',
  portrait: '/dela-portrait.png',
};

export const HERO = {
  headline: 'Creative web & mobile experiences, designed and built end to end.',
  intro:
    "I'm Dela, a digital architect. With a BSc in Management Information Systems, I sit right between business and technology, so I don't just build what's asked, I understand why it matters.",
};

export const STATS = {
  projects: { value: '20+', unit: 'completed' },
  current: 'Open to new web, software & mobile projects',
  disciplines: { value: '3', unit: 'web · software · mobile' },
};

/* -------------------------------- Work --------------------------------- */

export type Project = {
  slug: string;
  name: string;
  client: string;
  description: string;
  year: string;
  tags: string[];
  images: string[]; // images[0] is the cover
  fullBleed?: boolean; // cover is a full mockup that should fill its frame
  cutout?: boolean; // cover already sits on the card colour: no frame or shadow
  own?: boolean; // my own product, so not listed among clients
  github?: string;
  href?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'accommodation',
    name: 'Off Campus Accommodation Database',
    client: 'University of Nicosia',
    description:
      'An in-house database application that helps the University of Nicosia accommodation office manage verified off-campus housing, all in one place.',
    year: '2026',
    tags: ['Web app', 'JavaScript', 'SQL'],
    images: [
      '/project-1-accommodation.jpg',
      '/project-1.png',
      '/project-1-b.png',
      '/project-1-c.png',
      '/project-1-d.png',
      '/project-1-e.png',
    ],
    fullBleed: true,
    github: 'https://github.com/Martdel7ux/AccommodationOfficeDashboard',
  },
  {
    slug: 'hommie',
    name: 'Hommie',
    client: 'Hommie',
    own: true,
    description:
      'My own student-living app: verified homes, roommate matching, student events and a marketplace in one place. Live on the App Store, Android coming soon.',
    year: '2026',
    tags: ['Mobile app', 'React Native', 'Expo', 'Supabase'],
    images: ['/project-7-hommie.jpg'],
    cutout: true,
    github: 'https://github.com/Martdel7ux/HommieApp',
    href: 'https://apps.apple.com/us/app/hommie-platform/id6811326854',
  },
  {
    slug: 'chrisamol',
    name: 'Chrisamol Global Ventures',
    client: 'Chrisamol Global Ventures',
    description:
      'A website for a Ghanaian electrical engineering firm, presenting its services, projects, team, client testimonials and product showroom.',
    year: '2026',
    tags: ['Website', 'HTML', 'CSS'],
    images: ['/project-5-chrisamol.jpg'],
    fullBleed: true,
    github: 'https://github.com/Martdel7ux/Chrisamol-Global-ventures',
    href: 'https://www.chrisamolglobalventures.com/',
  },
  {
    slug: 'phibek',
    name: 'Phibek Ltd',
    client: 'Phibek Enterprise Limited',
    description:
      'A website for a Ghanaian construction and boat-manufacturing firm, presenting its building, civil engineering, electrical and marine work.',
    year: '2026',
    tags: ['Website', 'WordPress'],
    images: ['/project-6-phibek.jpg'],
    fullBleed: true,
    href: 'https://phibekltd.com/',
  },
  {
    slug: 'sci',
    name: 'SCI Physical Academy',
    client: 'SCI Physical Academy',
    description:
      'A bold marketing site for a physical training academy, built to turn visitors into members.',
    year: '2026',
    tags: ['Web design', 'HTML', 'CSS'],
    images: ['/project-2-sci.jpg', '/project-2.png', '/project-2-b.png', '/project-2-c.png'],
    fullBleed: true,
    github: 'https://github.com/Martdel7ux/Sci-physical-accademy-gym-website',
    href: 'https://sci-physical-accademy-gym-website.vercel.app/',
  },
  {
    slug: 'cltap',
    name: 'CLTAP',
    client: 'CLTAP',
    description:
      'A landing page for the Certificate in Legal Teaching & Academic Practice, built to market the course and drive enrolments.',
    year: '2026',
    tags: ['Website', 'HTML', 'CSS'],
    images: ['/project-3-cltap.jpg'],
    fullBleed: true,
    github: 'https://github.com/Martdel7ux/CLTAP-website',
    href: 'https://cltap.cy/',
  },
  {
    slug: 'sheabliss',
    name: 'Sheabliss Cosmetics',
    client: 'Sheabliss Cosmetics',
    description:
      'An online store for a business that makes and sells shea-butter cosmetics.',
    year: '2026',
    tags: ['E-commerce', 'WordPress', 'WooCommerce'],
    images: ['/project-4-sheabliss.jpg'],
    fullBleed: true,
    href: 'https://sheablisscosmetics.com/',
  },
];

/* -------------------------------- About -------------------------------- */

export const ABOUT = {
  lede: 'Based in Nicosia, Cyprus, designing and building for brands, businesses and institutions.',
  statement: 'I studied how business and technology fit together, learned to design and build, ',
  statementMuted: 'and never chose between the two.',
  paragraphs: [
    "I like making ideas real. Design decides how something feels, code decides how it works, and owning both is how I make products that are equal parts beautiful and solid.",
    "I'm curious, direct and a little obsessed with the details most people skip. I treat every project like it's my own, and I keep communication clear from the first call to launch day.",
  ],
  facts: [
    { label: 'Based in', value: 'Nicosia, Cyprus' },
    { label: 'Education', value: 'BSc Management Information Systems' },
    { label: 'Focus', value: 'Web, software & mobile' },
  ],
  quote: 'Building things that outlive the brief.',
  quoteNote:
    "I want people to use what I made and think \"this just works\", without ever noticing how much thought went into making it feel effortless.",
};

export const PRINCIPLES = [
  {
    icon: 'merge',
    title: 'Design and code, together',
    text: 'When the person who designs it also builds it, the details survive the trip to production.',
  },
  {
    icon: 'rocket',
    title: 'Built to outlive the brief',
    text: 'I build for the long run: fast, responsive and tested on real devices before anything ships.',
  },
  {
    icon: 'chat',
    title: 'Clear, direct communication',
    text: 'Technical or not, you always know where your project stands and why each decision was made.',
  },
] as const;

/* ------------------------------ Services ------------------------------- */

export const SERVICES = [
  {
    icon: 'pen',
    title: 'Website design & development',
    text: 'Marketing sites, landing pages and online stores that look sharp and convert.',
    includes: ['HTML, CSS & JavaScript', 'WordPress & WooCommerce', 'SEO & performance'],
  },
  {
    icon: 'phone',
    title: 'Mobile app development',
    text: 'Apps designed for real people and tested on real devices, from first sketch to launch.',
    includes: ['React Native', 'Android Studio', 'API integration'],
  },
  {
    icon: 'braces',
    title: 'Software development',
    text: 'Custom systems and databases that keep a business organised and running smoothly.',
    includes: ['C#, .NET & C++', 'SQL & Oracle Cloud', 'REST APIs'],
  },
] as const;

export const TOOLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'WordPress',
  'WooCommerce',
  'React Native',
  'Android Studio',
  'C#',
  '.NET',
  'C++',
  'SQL',
  'Microsoft Access',
  'Oracle Cloud',
  'REST APIs',
];

export const EDUCATION = {
  degree: 'BSc Management Information Systems',
  note: 'Business meets technology',
  text: "That mix is why every build I take on starts with the goal behind it: what it needs to do for the business, not just how it looks.",
};

export const STRENGTHS = [
  { title: 'Clear communication', note: 'With technical and non-technical people' },
  { title: 'Attention to detail', note: 'A structured way of working' },
  { title: 'Ownership', note: 'Leadership and independent execution' },
  { title: 'Always learning', note: 'Adaptable, curious, quick to pick things up' },
];

/* ------------------------------- Writing ------------------------------- */

export type Thought = {
  id: string;
  topic: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
};

export const THOUGHTS: Thought[] = [
  {
    id: 't1',
    topic: 'AI',
    title: 'Will AI replace developers, or rewrite the job?',
    excerpt:
      'The fear is replacement. The reality is leverage. What changes when typing code stops being the bottleneck.',
    date: 'Jun 2026',
    readTime: '3 min',
    image: '/thought-1.png',
    body: [
      'Every few months, someone announces the end of the developer. The demos are impressive: describe an app in a sentence, watch it appear. It is easy to look at that and assume the profession has an expiry date.',
      'But that reading confuses the tool with the job. Writing code was never the point. It was always the expensive, slow step between an idea and a working product. If something makes that step cheaper, it does not delete the work, it moves it.',
      'AI is genuinely good at the things that used to eat our days: boilerplate, syntax, translating a known pattern into a new file. It is far weaker at the things that actually decide whether software is good, knowing what to build, what to leave out, and why a particular trade-off matters for this specific business.',
      'So the job rewrites itself. Less time spent typing, more time spent deciding. The developer moves closer to an architect and an editor, someone who sets direction, reviews what the machine produces, and takes responsibility for the result.',
      'The people who struggle will be the ones who only ever sold their typing speed. The people who thrive will be the ones who understood the problem better than anyone else in the room, because that judgment is exactly what AI cannot hand you.',
      'Replacement is the lazy headline. Leverage is the real story. The same hour of work now reaches further than it ever has, and that has always been good news for people who actually like building things.',
    ],
  },
  {
    id: 't2',
    topic: 'Design',
    title: 'The blank canvas is dead. Long live the prompt.',
    excerpt:
      'When anyone can generate a layout in seconds, taste and intent become the real differentiators.',
    date: 'May 2026',
    readTime: '3 min',
    image: '/thought-2.png',
    body: [
      'For a long time, the blank canvas was sacred and a little terrifying. A new file, an empty artboard, a cursor blinking on line one. Half the craft was simply having the nerve and the skill to make the first mark.',
      'That friction is mostly gone. Today you can describe a layout, a logo, a whole colour world in a sentence and get ten versions back before your coffee is cold. The cost of producing something has collapsed.',
      'When production becomes free, it stops being the differentiator. If everyone can generate a competent design in seconds, then competence is no longer the prize. What is left is intent: knowing which of the ten versions is actually right, and why.',
      'This is good news for designers who think, and uncomfortable for designers who only execute. The valuable question shifts from can you make this, to should it exist, who is it for, and what feeling should it leave behind.',
      'The prompt did not kill design. It killed the excuse that the hard part was the blank canvas. The hard part was always taste and judgment, and now there is nowhere left to hide from it.',
    ],
  },
  {
    id: 't3',
    topic: 'Tech',
    title: 'Why every business will need a digital architect',
    excerpt:
      'Tools are getting cheaper and more powerful. The scarce skill is knowing what to build and why.',
    date: 'May 2026',
    readTime: '3 min',
    image: '/thought-3.png',
    body: [
      'Software has never been cheaper to make. Tools are powerful, templates are everywhere, and a small team can ship in weeks what used to take a year. You would think this makes everything easier.',
      'In practice it creates a new problem: paralysis by abundance. When you can build almost anything, the hard question is no longer how, it is what. Which thing actually moves the business, and which is just expensive noise.',
      'That gap is where most projects quietly fail. Not because the code was bad, but because nobody asked whether the thing should have been built that way, or at all. Effort gets spent in the wrong direction, very efficiently.',
      'This is the role I think of as a digital architect. Someone who sits between the business and the technology, understands both languages, and translates a real goal into the right system, not just a working one.',
      'As building gets easier, deciding what to build gets more valuable, not less. Every business will need someone who can hold the whole picture and point the tools at the right target. That is the work I care about most.',
    ],
  },
  {
    id: 't4',
    topic: 'AI',
    title: 'Taste is the last moat',
    excerpt:
      'As generation becomes a commodity, judgment is what is left. A short note on building things people feel.',
    date: 'Apr 2026',
    readTime: '2 min',
    image: '/thought-4.png',
    body: [
      'When a capability becomes available to everyone, it stops being an advantage. We are watching that happen with generation right now. Anyone can produce text, images, code, and design at volume, almost for free.',
      'So what is left when the output is a commodity? Judgment. The ability to look at a hundred options and know which one is right. Taste is simply judgment applied consistently, and it does not come out of a model.',
      'Taste sounds soft, but it is built like anything else, by paying attention. By noticing why one layout feels effortless and another feels heavy. By caring about the small decisions long after most people would have called it good enough.',
      'That caring is hard to automate because it is personal. It comes from what you have seen, what you have made, and what you refuse to ship. A machine can generate a thousand variations; it cannot tell you which one you should be proud of.',
      'As generation gets cheaper, taste gets rarer and more valuable. It is the last moat, and the good news is that it is one you can keep widening for the rest of your life.',
    ],
  },
];

/* ------------------------------- Contact ------------------------------- */

export const CONTACT = {
  heading: "Have an idea worth building? Let's cook.",
  text: "Tell me what you're building and book a discovery call. Web, software or mobile, let's make it real.",
  calendly: 'https://calendly.com/martinahoto4/30min',
  // Google Form that receives the project details.
  googleFormAction:
    'https://docs.google.com/forms/d/e/1FAIpQLSfCW-94xlBYOIre0yiVh9HWwGcPtfjJDXR04lVzaP02lYVlWQ/formResponse',
  googleFormEntries: {
    name: 'entry.785570178',
    email: 'entry.1005726310',
    service: 'entry.693360791',
    summary: 'entry.1344761999',
  },
  // Must match the Google Form's multiple-choice options exactly.
  services: ['Website Design/Development', 'Mobile App Development', 'Software Development'],
};

export const SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/martin-ahoto-5b07561a3/' },
  { name: 'GitHub', href: 'https://github.com/Martdel7ux' },
  { name: 'Instagram', href: 'https://www.instagram.com/delamarttin/' },
  { name: 'Facebook', href: 'https://www.facebook.com/ahotom' },
];

/* ------------------------------ Building stuff ------------------------------ */
// Things built and run outside client work. Each entry gets its own page at /building/<slug>.

export type Photo = {
  src: string;
  thumb: string;
  alt: string;
  focus?: string; // CSS object-position when the photo is cropped, e.g. '60% 40%'
};

export type Build = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
  link?: { label: string; href: string };
  photos: Photo[]; // photos[0] is the cover
};

const hommie = (n: number, alt: string): Photo => {
  const id = String(n).padStart(2, '0');
  return { src: `/building/hommie/${id}.jpg`, thumb: `/building/hommie/${id}-sm.jpg`, alt };
};

export const BUILDS: Build[] = [
  {
    slug: 'hommie-launch',
    title: 'Hommie launch night',
    kicker: 'App launch',
    summary:
      'I organised the launch night for Hommie, my student-living app. It’s now live on the App Store, with Android coming soon.',
    paragraphs: [
      'Hommie brings verified homes, compatible roommates, student events and a marketplace into one app: everything student living needs, in one place.',
      'To launch it, I hosted an evening for the people it was built for, walking the room through the product live and answering their questions. Hommie is now live on the App Store for iPhone and iPad, and the Android version is coming soon.',
    ],
    facts: [
      { label: 'Event', value: 'Launch night' },
      { label: 'Platforms', value: 'iPhone, iPad & Android' },
      { label: 'Availability', value: 'App Store now · Android soon' },
    ],
    link: { label: 'hommieapp.com', href: 'https://hommieapp.com/' },
    photos: [
      hommie(1, 'Guests gathered in front of the Hommie launch screen'),
      hommie(2, 'Presenting Hommie to the room'),
      hommie(3, 'Talking with guests during the launch'),
      hommie(4, 'A guest holding the Get Hommie on your phone flyer'),
      hommie(5, 'In conversation with a guest beside the demo laptop'),
      hommie(6, 'The audience applauding'),
      hommie(7, 'Guests listening by the windows'),
      hommie(8, 'Taking a selfie with the guests'),
      hommie(9, 'A guest asking a question'),
      hommie(10, 'Guests following along at a table'),
      hommie(11, 'Guests listening to the presentation'),
      hommie(12, 'Walking through the Find a Home screen'),
      hommie(13, 'Presenting the events feature'),
    ],
  },
];

/* ------------------------------ Testimonials ------------------------------ */
// Real client words only, added with each client's approval.
// The section stays hidden until at least one entry is here.

export type Testimonial = {
  quote: string;
  name: string;
  role: string; // e.g. 'Director, CLTAP'
  project?: string; // matches a project name, shown as a tag
  photo?: string; // optional headshot in /public
};

export const TESTIMONIALS: Testimonial[] = [];

/* ------------------------------ About page (/about) ------------------------------ */
// The long-form "Get to know me" page. Replace `story` with the detailed write-up;
// each string is one paragraph, and an entry with `heading` starts a new part.

export const ABOUT_PAGE = {
  intro: ABOUT.statement + ABOUT.statementMuted,
  story: [
    {
      heading: 'A little about me.',
      paragraphs: [
        "Hey, I'm Dela. I'm a developer, digital builder, and someone who has always been fascinated by the idea of turning thoughts into something real.",
        'My journey into technology started with curiosity. What began as an interest in how websites work gradually grew into a passion for building digital experiences, solving problems, and exploring what technology makes possible.',
        "Over the years, I've had the opportunity to work with different businesses, build websites and applications, experiment with new technologies, and bring ideas to life. I've also developed an interest in the bigger picture of product development: understanding people, identifying problems, and creating solutions that actually make a difference.",
        "I'm currently studying Management Information Systems, which has given me a perspective that goes beyond just writing code. I enjoy sitting at the intersection of technology, business, and creativity.",
        "I'm naturally curious, always experimenting, and rarely satisfied with knowing just enough. Whether I'm working on a client project, building something of my own, or exploring a new tool, I enjoy the process of learning, creating, and figuring things out.",
      ],
    },
  ] as { heading: string; paragraphs: string[] }[],
  closing: "Ultimately, I just love building things. And I believe I'm only getting started.",
  photos: [
    {
      src: '/about/02.jpg',
      thumb: '/about/02-sm.jpg',
      alt: 'Talking with guests at the Hommie launch',
      focus: '52% 45%',
    },
    {
      src: '/about/03.jpg',
      thumb: '/about/03-sm.jpg',
      alt: 'Presenting Hommie at its launch night',
    },
    {
      src: '/about/01.jpg',
      thumb: '/about/01-sm.jpg',
      alt: 'Speaking on stage at the University of Nicosia',
    },
  ] as Photo[],
};

/* ==========================================================================
   03. CONTENT & SCENES DATA
   ========================================================================== */
export const NTHFOLD_SCENES = {
  heroFold: {
    initialProgress: 0.38,
    unfoldedProgress: 1.15,
    foldedProgress: 0.04
  }
};

export const NTHFOLD_CONTENT = {
  nav: [
    { href: '#idea', label: 'Idea', mobileLabel: '01 / Idea' },
    { href: '#work', label: 'Work', mobileLabel: '02 / Work' },
    { href: '#ventures', label: 'Ventures', mobileLabel: '03 / Ventures' },
    { href: '#process', label: 'How we work', mobileLabel: '04 / How we work' },
    { href: '#contact', label: 'Next fold', mobileLabel: '05 / Next fold' }
  ],
  hero: {
    headline: 'Vision beyond reality.',
    lead: 'An AI studio making products, moving image, and original ventures—turning what is imagined into what exists.',
    ctaLabel: "See what we're building",
    ctaHref: '#work'
  },
  idea: {
    kicker: '01 / The idea',
    heading: 'Seeing past what is real.',
    nthNote: 'Nth means there is always another one: one piece of work finishes only by folding open into the next.'
  },
  work: {
    kicker: '02 / The work',
    heading: 'Many things at once.',
    lead: 'A studio field, not a product catalogue. Software, moving image, and live experiments share one workbench.',
    pillars: [
      {
        mode: 'Mode 01',
        title: 'AI products',
        desc: 'Software that uses AI to handle a real operational or creative job cleanly.',
        accent: 'var(--accent-yellow)'
      },
      {
        mode: 'Mode 02',
        title: 'AI video & imagery',
        desc: 'Art-directed films and still worlds built with one camera, one light, and one grade.',
        accent: 'var(--accent-blue)'
      },
      {
        mode: 'Mode 03',
        title: 'Experiments & tools',
        desc: 'Working prototypes testing how people talk, track, and decide with AI.',
        accent: 'var(--accent-red)'
      }
    ],
    filters: [
      { id: 'all', label: 'All work (6)' },
      { id: 'product', label: 'AI products (3)' },
      { id: 'tool', label: 'Tools & experiments (3)' }
    ],
    items: [
      {
        id: 'auctroniq',
        imageId: 'W1',
        category: 'product',
        tag: 'W1 · AI product',
        title: 'Auctroniq',
        desc: 'AI live auction broadcast for college fests and esports leagues.',
        status: 'In development (confirm)',
        statusType: 'confirm',
        accent: 'var(--accent-yellow)'
      },
      {
        id: 'eventia',
        imageId: 'W2',
        category: 'product',
        tag: 'W2 · AI product',
        title: 'Eventia',
        desc: 'Agentic AI event management for schedules, logistics, and live runs.',
        status: 'In development (confirm)',
        statusType: 'confirm',
        accent: 'var(--accent-blue)'
      },
      {
        id: 'talkeasy',
        imageId: 'W3',
        category: 'product',
        tag: 'W3 · AI product',
        title: 'Talkeasy',
        desc: 'AI language learning built around natural spoken practice.',
        status: 'In development (confirm)',
        statusType: 'confirm',
        accent: 'var(--accent-yellow)'
      },
      {
        id: 'grid-pulse',
        imageId: 'W4',
        category: 'tool',
        tag: 'W4 · AI tool',
        title: 'Grid Pulse',
        desc: 'AI traffic intelligence for reading street flow and congestion patterns.',
        status: 'In development (confirm)',
        statusType: 'confirm',
        accent: 'var(--accent-red)'
      },
      {
        id: 'freshness-passport',
        imageId: 'W5',
        category: 'tool',
        tag: 'W5 · AI experiment',
        title: 'Freshness Passport',
        desc: 'Food-waste SaaS prototype tracking perishability across supply handoffs.',
        status: 'Prototype',
        statusType: 'prototype',
        accent: 'var(--accent-yellow)'
      },
      {
        id: 'rumours',
        imageId: 'W6',
        category: 'tool',
        tag: 'W6 · AI experiment',
        title: 'Rumours',
        desc: 'AI football transfer rumours gathered, weighed, and surfaced in one feed.',
        status: 'In development (confirm)',
        statusType: 'confirm',
        accent: 'var(--accent-red)'
      }
    ],
    honestyNote: 'Status note: Freshness Passport is listed as a prototype; items marked "confirm" await pre-launch status verification before public release. Images W4–W6 use flat 4:5 placeholders pending generation.'
  },
  ventures: {
    kicker: '03 / Nthfold ventures',
    heading: 'Built in public, fold by fold.',
    items: [
      {
        id: 'pitchgami',
        imageId: 'V1',
        variant: 'pitchgami',
        reversed: false,
        headerLabel: 'Venture 01 · Football',
        status: 'Live',
        statusType: 'live',
        title: 'Pitchgami',
        desc: 'Football told through folded form—match stories, geometry, and play in print and digital.',
        footerLeft: 'an Nthfold venture',
        footerRight: 'URL to confirm'
      },
      {
        id: 'folded-wicket',
        imageId: 'V2',
        variant: 'wicket',
        reversed: true,
        headerLabel: 'Venture 02 · Cricket',
        status: 'Live',
        statusType: 'live',
        title: 'Folded Wicket',
        desc: "Cricket seen through crease and craft—slow-burn storytelling for people who love the game's edges.",
        footerLeft: 'an Nthfold venture',
        footerRight: 'URL to confirm'
      },
      {
        id: 'venture-03',
        imageId: 'V3',
        variant: 'soon-blue',
        reversed: false,
        headerLabel: 'Venture 03 · Name to be added',
        status: 'Coming soon',
        statusType: 'soon',
        title: 'Venture 03',
        desc: 'Sealed in paper, seam already lit. Subject and name will open when it is ready to stand in public.',
        footerLeft: 'an Nthfold venture',
        footerRight: 'Unlabelled fold'
      },
      {
        id: 'venture-04',
        imageId: 'V4',
        variant: 'soon-grey',
        reversed: true,
        headerLabel: 'Venture 04 · Name to be added',
        status: 'Coming soon',
        statusType: 'soon',
        title: 'Venture 04',
        desc: 'A fourth independent bet taking shape behind the crease. Name to be confirmed before launch.',
        footerLeft: 'an Nthfold venture',
        footerRight: 'Unlabelled fold'
      },
      {
        id: 'more',
        imageId: 'V5',
        variant: 'more',
        reversed: false,
        headerLabel: 'Open slot · 05+',
        status: 'Unfinished edge',
        statusType: 'open',
        title: 'More folds are coming.',
        desc: 'Two live, two sealed, and space left deliberately open. Nth means the studio never treats the current set as final.',
        footerLeft: 'an Nthfold venture',
        footerHref: '#contact',
        footerLinkLabel: 'Pitch a fold →'
      }
    ]
  },
  process: {
    kicker: '04 / How we work',
    heading: 'One world, directed like film.',
    lead: 'Every AI video and image piece begins with restraint: one lens feel, one light, one colour grade, shaped across five deliberate steps.',
    steps: [
      {
        num: '01',
        title: 'Brief',
        copy: 'Lock the premise, camera, and visual rules before generating a single frame.',
        swatch: '#FFD21F',
        output: 'Single-page visual bible: lens, light direction, palette limits, and the impossible element.',
        rule: 'No text, logos, or stock look inside frames. Warm paper-white highlights, deep ink shadows.'
      },
      {
        num: '02',
        title: 'Generate',
        copy: 'Run controlled passes for motion, texture, and impossible-real geometry.',
        swatch: '#2F4BFF',
        output: 'Curated still and motion studies testing paper materiality, refraction, and physical seams.',
        rule: 'Keep the same 50mm studio room feel across variants rather than chasing random spectacle.'
      },
      {
        num: '03',
        title: 'Direct',
        copy: 'Shape pacing, framing, and continuity so every shot shares one room.',
        swatch: '#E5322D',
        output: 'Sequenced camera angles, transitions, and crease reveals cut like a short physical film.',
        rule: 'Motion stays slow, deliberate, and weight-bearing—every move has a reason.'
      },
      {
        num: '04',
        title: 'Refine',
        copy: 'Grade highlights, deepen ink shadows, and clean seams until it holds up still or moving.',
        swatch: '#0B0B0C',
        output: 'Colour-matched masters, unified grain floor, and crisp 2400px WebP/JPEG plates.',
        rule: 'Verify typography contrast, edge clarity, and zero artefacts at 1:1 scale.'
      },
      {
        num: '05',
        title: 'Deliver',
        copy: 'Ship finished films, still worlds, and interactive systems ready for real audiences.',
        swatch: '#9AA0A6',
        output: 'Production films, interactive WebGL/DOM experiences, or live AI software shipped in public.',
        rule: 'Every completed work opens a clear crease toward the next fold.'
      }
    ]
  },
  contact: {
    kicker: '05 / Next fold',
    heading: 'Ready for the next fold?',
    lead: 'If you have an AI product to build, a film world to direct, or an odd venture worth making real, open a conversation.',
    email: 'hello@nthfolds.in',
    instagramHandle: '@nthfold',
    instagramUrl: 'https://instagram.com/nthfold',
    confirmNote: 'Pre-launch placeholders to confirm: hello@nthfolds.in, @nthfold, and domain (nthfolds.in or nthfold.in).'
  }
};

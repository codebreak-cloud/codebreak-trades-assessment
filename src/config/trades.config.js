// Config-driven assessment definition for the "trades" vertical.
// A new vertical (clinics, professional services, agencies...) should be a new
// config file matching this shape, run through the same engine/UI.

export const tradesConfig = {
  id: 'trades',
  sector: 'TRADES',
  meta: {
    title: 'Codebreak | Trades Growth Assessment',
    profession: 'trades businesses',
    growthGuideName: 'the trades growth guide',
  },

  questions: [
    {
      id: 'lead',
      num: '01',
      role: 'INTEL',
      prompt: 'Where does most of your work come from right now?',
      scored: false,
      options: [
        { k: 'wom', label: 'Word of mouth and repeat customers' },
        { k: 'directories', label: 'Checkatrade, Rated People, or similar' },
        { k: 'google', label: 'We get found on Google' },
        { k: 'ads', label: 'We already run ads' },
        { k: 'hitmiss', label: "Honestly, it's a bit hit and miss" },
      ],
    },
    {
      id: 'revenue',
      num: '02',
      role: 'CLEARANCE',
      prompt: "What's your business turning over per year?",
      scored: false,
      isRevenueGate: true,
      options: [
        { k: 'u500', label: 'Under £500k', offramp: true },
        { k: '500-750', label: '£500k to £750k', band: '£500k to £750k' },
        { k: '750-3m', label: '£750k to £3m', band: '£750k to £3m' },
        { k: '3m', label: '£3m+', band: '£3m+' },
      ],
    },
    {
      id: 'capacity',
      num: '03',
      role: 'CAPACITY',
      prompt: 'If enquiries doubled next month, could you handle the work?',
      scored: true,
      options: [
        { k: 'yes', label: "Yes, we've got capacity to grow into", points: 2 },
        { k: 'stretch', label: "We could stretch, but we'd need to hire soon", points: 1 },
        { k: 'flat', label: "No, we're already flat out", points: 0, maxed: true },
      ],
    },
    {
      id: 'jobvalue',
      num: '04',
      role: 'YIELD',
      prompt: "What's a typical job worth to you?",
      scored: true,
      options: [
        { k: 'u500', label: 'Under £500', points: 0 },
        { k: '500-2k', label: '£500 to £2k', points: 1 },
        { k: '2-10k', label: '£2k to £10k', points: 2 },
        { k: '10k', label: '£10k+', points: 2 },
      ],
    },
    {
      id: 'followup',
      num: '05',
      role: 'RESPONSE',
      prompt: 'When a new enquiry comes in, how fast do you respond?',
      scored: true,
      options: [
        { k: 'hour', label: 'Within the hour, every time', points: 2 },
        { k: 'sameday', label: 'Same day usually', points: 1 },
        { k: 'varies', label: 'When we get a chance, it varies', points: 0 },
      ],
    },
    {
      id: 'numbers',
      num: '06',
      role: 'METRICS',
      prompt: 'Do you know what it costs you to win a new customer?',
      scored: true,
      options: [
        { k: 'exact', label: 'Yes, to the pound', points: 2 },
        { k: 'roughly', label: 'Roughly', points: 1 },
        { k: 'noidea', label: 'No idea', points: 0 },
      ],
    },
    {
      id: 'referral',
      num: '07',
      role: 'FRAGILITY',
      prompt: 'How much of your work comes from referrals and repeat customers?',
      scored: false,
      options: [
        { k: 'most', label: 'Almost all of it, 80%+', high: true },
        { k: 'halfplus', label: 'More than half', high: true },
        { k: 'half', label: 'About half and half' },
        { k: 'less', label: 'Less than half' },
      ],
    },
    {
      id: 'mindset',
      num: '08',
      role: 'HISTORY',
      prompt: 'Have you tried paid advertising before?',
      scored: false,
      options: [
        { k: 'never', label: "Never, we've always relied on word of mouth", mind: 'never' },
        { k: 'self', label: "Tried it ourselves, didn't really work", mind: 'self' },
        { k: 'agency', label: 'Used an agency, got clicks but no real results', mind: 'agency' },
        { k: 'flat', label: "Running ads now, but it's flat or unpredictable", mind: 'flat' },
        { k: 'working', label: "Running ads now, and they're working well for us", mind: 'working' },
      ],
    },
  ],

  scoredIds: ['capacity', 'jobvalue', 'followup', 'numbers'],

  scoreBands: [
    { min: 8, code: 'GREEN' },
    { min: 5, code: 'AMBER' },
    { min: 0, code: 'RED-FOUNDATIONS' },
  ],

  verdictPresentation: {
    GREEN: { codeLabel: 'READY TO SCALE', status: 'CLEARED', alert: false },
    AMBER: { codeLabel: 'ALMOST THERE', status: 'HOLD', alert: false },
    'RED-FOUNDATIONS': { codeLabel: 'FOUNDATIONS FIRST', status: 'ABORT', alert: true },
    'RED-MAXED': { codeLabel: 'CAPACITY LOCK', status: 'ABORT', alert: true },
    OFFRAMP: { codeLabel: 'NOT YET IN RANGE', status: 'STANDBY', alert: false },
  },

  strengthMap: {
    'capacity:yes': "you've got the room to take on more, which most trades businesses your size don't",
    'jobvalue:2-10k': 'your jobs are worth enough that the paid maths works comfortably',
    'jobvalue:10k': 'your jobs are worth enough that the paid maths works comfortably',
    'followup:hour': 'you respond fast, which is where most trades businesses quietly lose paid leads',
    'numbers:exact': "you know your numbers, so you'll spend with a target, not a hope",
  },
  strengthFallback: "you've got real building blocks in place",

  leakMap: {
    'followup:varies': "your follow-up speed is where you'd be losing paid leads, they go cold in minutes",
    'followup:sameday': 'your follow-up could be sharper, and fast replies are where paid leads are won or lost',
    'numbers:noidea': "you don't yet know what a customer is worth to win, so spend would be a guess",
    'numbers:roughly': 'your numbers are still rough, and paid rewards knowing them to the pound',
    'jobvalue:u500': 'at your current job value the paid maths is tight, worth a hard look before scaling',
    'jobvalue:500-2k': 'your job values are workable but not generous, so the maths needs watching',
    'capacity:stretch': "you'd need to hire soon to take the extra work, worth planning before you turn the taps on",
  },

  mindsetMap: {
    never: "You've never run paid, which means no bad habits to unlearn. That's a cleaner start than most.",
    self: "You've tried paid yourself. The gap between dabbling and a system is the whole game, and it's the gap we close for a living.",
    agency: "You've been sold activity before, not outcomes. That's exactly the owner we built this for.",
    flat: "You're already running ads, they're just flat. You're sold on paid, you need someone who can make it land.",
    working: "Paid's clearly working for you already, which means the ceiling here is higher than most realise.",
  },

  referralLine:
    "Most of your work still comes through referrals. It's carried you this far, but it's the one pipeline you can't switch on when a quiet month lands.",

  channelRec: {
    highValue: 'Google Search and paid social is where your money is, high intent plus the demand you create.',
    lowValue: 'Paid social is your volume play, Facebook and Instagram in front of the right local audience.',
    highValueOptions: ['2-10k', '10k'],
    frontier:
      'The newer surfaces, YouTube, ChatGPT Ads and AI search, are where you get ahead of every competitor still asleep on them.',
  },

  copy: {
    landing: {
      eyebrow: 'FOR ESTABLISHED TRADES BUSINESSES DOING £500K+',
      h1Pre: "Where's Your Next ",
      h1Highlight: 'Big Job',
      h1Post: ' Really Coming From?',
      subhead:
        'The 2-minute assessment that tells you whether your pipeline is predictable enough to grow, or exactly what’s holding it back. No jargon, no sales pitch, just a straight answer.',
      ctaPrimary: 'SEE WHERE YOUR BUSINESS STANDS →',
      ctaSubline: "Under 2 minutes. If your business is a fit, we'll invite you to a private growth call.",
      heroTag: '● REC  TARGET: OWNER',
      trustHeader: 'Trusted by service businesses that were done relying on word of mouth',
      trustFigure: '£300M',
      trustLine: 'in trackable sales driven for service businesses.',
      whatKicker: '// DIAGNOSTIC INTEGRITY',
      whatH2: 'This Isn’t Another Agency Quiz Designed To Sell You Something',
      whatBody: [
        'Most "free assessments" are a form in a nice jacket. Answer a few questions, get told you’re perfect, get chased by a salesperson three minutes later.',
        'We built this one differently. It answers one question, honestly: is your business actually ready to grow through paid advertising, or would spending on ads right now just burn money.',
        "Sometimes the answer is not yet. If that's you, we'll say so, and we'll tell you what to fix first. No spin. Just money in versus money out.",
      ],
      painKicker: '// THREAT ASSESSMENT',
      painH2: "You're Busy Now. But Do You Actually Control It?",
      painLead: "Most established trades businesses don't have a marketing problem. They have a predictability problem.",
      painBody: [
        "The work comes in. Referrals, repeat customers, Checkatrade, the odd job off Google. It's enough. Most months.",
        "Then a quiet month lands, and you feel it in your stomach before you see it in the bank. The pipeline you can't see is the pipeline you can't control.",
        "You've thought about ads. Maybe you tried them yourself and they fizzled. Maybe you paid an agency who sent you a report full of clicks and not one number that told you whether you made a penny.",
        'So you went back to what you know. Referrals. Word of mouth. Hoping the phone rings.',
      ],
      painQuote: 'Hope is not a pipeline.',
      readingsKicker: '// OUTPUT: 3 READINGS',
      readingsH2: "In 2 Minutes, You'll Know",
      readings: [
        {
          tag: 'READING 01',
          title: 'Where You Stand',
          body: 'A clear verdict on whether your business is ready to scale, almost there, or needs its foundations sorted first. No score to argue with. A straight answer.',
        },
        {
          tag: 'READING 02',
          title: "What's Quietly Leaking",
          body: "The one thing costing you paid leads before you've spent a penny. Slow follow-up. Job values that make the maths too tight. Not knowing what it costs you to win a customer.",
        },
        {
          tag: 'READING 03',
          title: 'Which Channels Fit',
          body: 'Whether Google, Meta, YouTube or AI search is where your money would work hardest, based on how your business actually makes money, not on what’s trendy.',
        },
      ],
      testimonialsH2Pre: 'Businesses That Stopped Guessing And Started ',
      testimonialsH2Highlight: 'Growing',
      testimonials: [
        {
          quote:
            'We used them for our ad campaign and received quality leads, and lots of them. Great onboarding and service throughout. We’re continuing to use them.',
          author: 'Barry',
        },
        {
          quote:
            'I came to them with an ad strategy that was basically boost post and hope for the best. They turned it into something data-driven.',
          author: 'Fraser Reynolds',
        },
        {
          quote: 'Worth it for anybody looking to grow their business.',
          author: 'Ika Sutton',
        },
      ],
      aboutKicker: '// OPERATOR PROFILE',
      aboutH2: "Who's Behind This?",
      aboutBody: [
        "Codebreak is a performance marketing agency in Shrewsbury. We build and run done-for-you marketing systems for service businesses that have outgrown referrals.",
        "We are the opposite of the agency that burned you. We tell you the truth, we own the outcome, and we report on the one number that matters: money in versus money out.",
      ],
      aboutSignature: 'Founded by Joel Stone, author of Stay Hungry.',
      finalKicker: '// FINAL DIRECTIVE',
      finalH2: 'Referrals Got You Here. They Won’t Get You There.',
      finalSub: 'Two minutes now is the difference between a business that grows on purpose and one that grows on luck.',
      finalCta: 'SEE WHERE YOUR BUSINESS STANDS →',
      finalProof: 'Over 10 years. £300M+ in trackable sales. A straight answer in under 2 minutes.',
    },
    assessment: {
      diagnosticVersion: 'CB-DIAGNOSTIC v1.0',
      bootLines: [
        { text: '> INITIALISING CB-DIAGNOSTIC...' },
        { text: '> LOADING TRADES PROFILE MODULE...', ok: true },
        { text: '> CALIBRATING SCORING ENGINE...', ok: true },
        { text: '> ESTABLISHING SECURE CHANNEL...', ok: true },
        { text: '> TARGET ACQUIRED. BEGINNING SCAN.', accent: true },
      ],
      lockingLines: [
        '> PROCESSING 8 DATA POINTS...',
        '> RUNNING SCORING ENGINE...',
        '> ASSESSMENT LOCKED.',
      ],
      captureFullTag: 'INTENT CONFIRMED',
      captureFullHeadline: 'Your results are ready.',
      captureFullSub: 'Where should we send them?',
      captureFullCta: 'SHOW MY RESULTS →',
      captureFullFoot: "Your answers stay private. If your business is a fit, we'll invite you to a private growth call.",
      captureOfframpTag: 'ACCESS: STANDBY TIER',
      captureOfframpHeadline: 'Want the trades growth guide?',
      captureOfframpSub: "You're not quite in range for a call yet, but the guide is the exact groundwork that gets you there.",
      captureOfframpCta: 'SEND ME THE GUIDE →',
      captureOfframpFoot: 'One email. The trades growth guide. No call, no chasing.',
    },
    footer: {
      legal: [
        'Codebreak Group Limited. Company no. 09836360.',
        '4 The Creative Quarter, Shrewsbury Business Park, Shrewsbury, SY2 6LG.',
        'Privacy Policy  //  Terms  //  01743 491356',
      ],
      disclaimer:
        'This site is not part of, endorsed by, or affiliated with Meta Platforms, Inc. (Facebook, Instagram), Google LLC, YouTube, OpenAI (ChatGPT) or any other platform. All product names, logos and trademarks are the property of their respective owners and are referenced for identification only. Results referenced are specific to the businesses concerned and are not a guarantee of future performance.',
    },
  },

  verdictCopy: {
    GREEN: {
      headline: (name) => `You're ready to scale, ${name}.`,
      buildParas: ({ band, strength, leak, channelRec, referralLine, mindsetLine }) => [
        `At ${band} with the capacity to take on more, you've got the two things most trades businesses don't when they come to us: room to grow and jobs worth winning. ${strength}.`,
        leak ? `The one thing worth tightening: ${leak}.` : null,
        channelRec,
        referralLine || null,
        mindsetLine,
        "The next step is a private growth consultation. We'll show you the numbers behind scaling this properly, what it should cost you to win a customer, and where your budget works hardest.",
      ],
      ctaLabel: 'BOOK YOUR GROWTH CONSULTATION →',
      soft: false,
      cta: 'calendly',
    },
    AMBER: {
      headline: (name) => `You're close, ${name}. Here's what stands between you and scaling.`,
      buildParas: ({ band, strength, leak, secondLeak, channelRec, referralLine, mindsetLine, flagLeaking, cap }) => [
        `At ${band} you're in the right place, and ${strength}. But there's a gap or two worth naming before you spend a penny on ads.`,
        leak ? `${cap(leak)}.` : null,
        secondLeak ? `${cap(secondLeak)}.` : null,
        "That's fixable, and it's exactly the kind of thing we sort before we scale anyone.",
        channelRec,
        flagLeaking
          ? "One more thing: paid's clearly working for you, so there's a bigger ceiling here than you might realise. Your numbers say there's a leak you can't see yet."
          : referralLine || null,
        flagLeaking ? referralLine || null : mindsetLine,
        "The fastest way to close the gap is a growth consultation. We'll show you what to fix and in what order.",
      ],
      ctaLabel: 'BOOK YOUR GROWTH CONSULTATION →',
      soft: false,
      cta: 'calendly',
    },
    'RED-FOUNDATIONS': {
      headline: (name) => `Honest answer? Not yet, ${name}.`,
      buildParas: ({ leak, secondLeak, referralLine, cap }) => [
        "Scaling on paid right now would cost you money, and we'd rather tell you that than take it. That's not what most agencies would say, but it's the truth.",
        leak ? `${cap(leak)}.` : null,
        secondLeak ? `${cap(secondLeak)}.` : null,
        'Get these foundations right first and paid becomes a growth lever instead of an expensive lesson.',
        referralLine || null,
        "We've put the essentials in one place to help you get there.",
      ],
      ctaLabel: 'GET THE TRADES GROWTH GUIDE →',
      soft: true,
      note: "When you've got the foundations in place, come back and run this again. We'll be here.",
      cta: 'guide',
    },
    'RED-MAXED': {
      headline: (name) => `You don't have a marketing problem, ${name}. You've got a capacity problem.`,
      buildParas: ({ referralLine }) => [
        "You told us you're already flat out. Here's the honest truth: more leads right now won't help you. It just creates enquiries you can't service and a reputation for slow replies, which is the fastest way to undo everything you've built.",
        'Fix capacity first, whether that’s hiring, systems or subcontracting, and then paid advertising becomes a way to grow on purpose instead of a stress multiplier.',
        referralLine || null,
      ],
      ctaLabel: 'GET THE TRADES GROWTH GUIDE →',
      soft: true,
      note: 'When you’ve got the capacity to take on more, come back and run this again. That’s the moment paid starts paying off for you.',
      cta: 'guide',
    },
    OFFRAMP: {
      headline: (name) => `You're building something, ${name}.`,
      buildParas: () => [
        "You're just not quite at the stage where paid ads pay off yet.",
        "Below around £500k, paid advertising usually costs more than it returns, because the systems and numbers underneath it aren't mature enough to scale profitably. Spending now tends to burn cash you can't spare.",
        "The good news: the work you do between now and £500k is exactly what makes paid work later. We've put the essentials in one place.",
      ],
      ctaLabel: 'GET THE TRADES GROWTH GUIDE →',
      soft: true,
      note: "Come back and run this again when you're at £500k+. That's when this gets interesting.",
      cta: 'guide',
    },
  },
};

export default tradesConfig;

// ============================================================
// FICTIONAL DEMO CONTENT
// Freedom Ridge Veterans Resource Center is an invented 501(c)(3)
// nonprofit for demonstration purposes. All names, addresses, phone
// numbers, staff, statistics, board members, and financials are
// fictional. Swapping in a real client is a single-file change.
//
// EXCEPTION: The Veterans Crisis Line (988 press 1 / text 838255) is a
// real public resource and must remain accurate.
//
// DATES: nothing here stores a literal calendar date. Events, notices, and
// news carry a `schedule` rule from src/lib/schedule.ts that resolves against
// the build date, so the site never advertises something that already
// happened. See that file for the rule vocabulary.
// ============================================================
import type { Recurrence } from './schedule';

/**
 * Shapes for the dated / enumerated collections below.
 *
 * These exist so each array has ONE element type. Annotating the fields inline
 * with `as const` instead made every entry its own literal type, so
 * `SiteConfig['events'][number]` came out as a union of six near-identical
 * shapes and nothing downstream could add a resolved `date` to it.
 */
export type BranchKey = 'army' | 'usmc' | 'navy' | 'usaf' | 'ussf' | 'uscg' | 'guard' | 'default';

export type Testimonial = {
  name: string;
  branch: BranchKey;
  role: string;
  text: string;
};

export type SiteEvent = {
  id: string;
  schedule: Recurrence;
  title: string;
  time: string;
  location: string;
  category: string;
  /** 'walk-in' needs no sign-up; 'rsvp' asks people to contact us first. */
  registration: 'walk-in' | 'rsvp';
  description: string;
};

export type SiteNews = {
  slug: string;
  schedule: Recurrence;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  readMinutes: number;
  image: string;
  body: string[];
};

export type SiteNotice = {
  id: string;
  /** May contain {q}, {y}, and {month} placeholders filled from the resolved date. */
  title: string;
  schedule: Recurrence;
  /** 'next' resolves to the upcoming occurrence, 'latest' to the most recent past one. */
  when: 'next' | 'latest';
  category: 'notice' | 'agenda';
  summary: string;
  fileUrl: string;
};

export type PartnerKind = 'employer' | 'housing' | 'community';

export type SiteClosure = {
  id: string;
  name: string;
  schedule: Recurrence;
  /** Shift a weekend date to the nearest weekday, like federal holidays. */
  observed?: boolean;
};

export const siteConfig = {
  name: 'Freedom Ridge Veterans Resource Center',
  shortName: 'Freedom Ridge VRC',
  tagline: 'Every veteran deserves a path forward',
  mission:
    'We help veterans, service members, and military families get their VA benefits, find a stable place to live, find work, and get mental health care. It is all free, and one team helps you with every part of it.',
  description:
    'Freedom Ridge Veterans Resource Center is a nonprofit serving veterans and military families in the Sacramento region with free help on VA benefits and claims, housing, employment, and mental health. No cost, no waitlist for intake, no wrong door.',

  // Live host. Includes the /Freedom-Ridge-VRC project path so canonicals, the
  // sitemap, and robots.txt match where Pages actually serves the site.
  url: 'https://alectronic-solutions.github.io/Freedom-Ridge-VRC',

  // Contact / NAP (fictional)
  email: 'connect@freedomridgevrc.org',
  phone: '(916) 555-0142',
  phoneHref: '+19165550142',
  address: {
    street: '1450 Sample Address Drive, Suite 200',
    city: 'Sacramento',
    region: 'CA',
    postalCode: '95814',
    full: '1450 Sample Address Drive, Suite 200, Sacramento, CA 95814',
  },
  // Approximate downtown Sacramento coordinates, matching the map embed on the
  // contact page. Feeds the geo block in the NGO schema.
  geo: { latitude: 38.5816, longitude: -121.4944 },
  // Times use \u00A0 ("8:00\u00A0AM") so a line never ends on "8:00" with
  // "AM" on the next. Keep it when editing any time below.
  hours: [
    { day: 'Monday to Thursday', time: '8:00\u00A0AM to 6:00\u00A0PM' },
    { day: 'Friday', time: '8:00\u00A0AM to 4:00\u00A0PM' },
    { day: 'Saturday', time: '9:00\u00A0AM to 1:00\u00A0PM (by appointment)' },
    { day: 'Sunday', time: 'Closed' },
  ],
  ein: '87-0000000', // fictional
  founded: 2009,
  serviceArea:
    'Serving veterans in Sacramento, Elk Grove, Roseville, Folsom, Rancho Cordova, Citrus Heights, and across the greater Sacramento region.',

  // REAL public crisis resource — keep accurate.
  crisisLine: {
    label: 'Veterans Crisis Line',
    call: '988',
    callNote: 'then\u00A0press\u00A01',
    callHref: '988',
    text: '838255',
    chatUrl: 'https://www.veteranscrisisline.net/get-help-now/chat/',
    // TTY number as VA.gov publishes it ("If you have hearing loss, call TTY:
    // 800-799-4889"). Checked against va.gov in September 2026.
    tty: '800-799-4889',
    ttyHref: '+18007994889',
    siteUrl: 'https://www.veteranscrisisline.net/',
  },

  // Grouped primary navigation. Each group is a disclosure menu in the header
  // (USWDS / VA.gov pattern), and the mobile panel lists the same groups.
  // Every route on the site is reachable from here.
  navGroups: [
    {
      label: 'Services',
      items: [
        { label: 'All services', href: '/services/' },
        { label: 'Benefits and claims', href: '/services/benefits-claims/' },
        { label: 'Housing', href: '/services/housing/' },
        { label: 'Employment', href: '/services/employment/' },
        { label: 'Mental health', href: '/services/mental-health/' },
      ],
    },
    {
      label: 'Get help',
      items: [
        { label: 'Who we serve', href: '/eligibility/' },
        { label: 'Resource directory', href: '/resources/' },
        { label: 'Forms', href: '/forms/' },
        { label: 'Language help', href: '/language-assistance/' },
        { label: 'Contact us', href: '/contact/' },
      ],
    },
    {
      label: 'News and events',
      items: [
        { label: 'Events', href: '/events/' },
        { label: 'News and stories', href: '/news/' },
        { label: 'Public notices', href: '/notices/' },
      ],
    },
    {
      label: 'About',
      items: [
        { label: 'About us', href: '/about/' },
        { label: 'Our partners', href: '/partners/' },
        { label: 'Financials', href: '/transparency/' },
        { label: 'Accessibility', href: '/accessibility/' },
      ],
    },
    {
      label: 'Get involved',
      items: [
        { label: 'Ways to help', href: '/get-involved/' },
        { label: 'Donate', href: '/donate/' },
        { label: 'Volunteer', href: '/volunteer/' },
        { label: 'Partner with us', href: '/partners/' },
      ],
    },
  ],

  // Days the office is closed. Rules, not dates (see src/lib/schedule.ts):
  // a closure inside the next two weeks shows as a site-wide alert.
  // `observed` moves a fixed-date holiday that lands on a weekend to the
  // Friday before or the Monday after, the way federal holidays work.
  closures: ([
    { id: 'new-year', name: "New Year's Day", schedule: { kind: 'annual', month: 1, day: 1 }, observed: true },
    { id: 'mlk', name: 'Martin Luther King Jr. Day', schedule: { kind: 'monthly', nth: 3, weekday: 1, interval: 12, anchorMonth: 0 } },
    { id: 'presidents', name: "Presidents' Day", schedule: { kind: 'monthly', nth: 3, weekday: 1, interval: 12, anchorMonth: 1 } },
    { id: 'memorial', name: 'Memorial Day', schedule: { kind: 'monthly', nth: -1, weekday: 1, interval: 12, anchorMonth: 4 } },
    { id: 'juneteenth', name: 'Juneteenth', schedule: { kind: 'annual', month: 6, day: 19 }, observed: true },
    { id: 'independence', name: 'Independence Day', schedule: { kind: 'annual', month: 7, day: 4 }, observed: true },
    { id: 'labor', name: 'Labor Day', schedule: { kind: 'monthly', nth: 1, weekday: 1, interval: 12, anchorMonth: 8 } },
    { id: 'veterans', name: 'Veterans Day', schedule: { kind: 'annual', month: 11, day: 11 }, observed: true },
    { id: 'thanksgiving', name: 'Thanksgiving', schedule: { kind: 'monthly', nth: 4, weekday: 4, interval: 12, anchorMonth: 10 } },
    { id: 'christmas', name: 'Christmas Day', schedule: { kind: 'annual', month: 12, day: 25 }, observed: true },
  ] as SiteClosure[]),

  // ── Four service pillars ──────────────────────────────
  services: [
    {
      slug: 'benefits-claims',
      icon: 'FileText',
      title: 'Benefits and Claims Help',
      short: 'Free, accredited help filing and appealing VA claims.',
      description:
        'Our accredited service officers help you find out which VA benefits you can get and file your claim correctly the first time. That includes disability pay, pension, education, and survivor benefits.',
      detail:
        'VA claims have a lot of forms and deadlines. We go through each one with you, so you get everything you have earned.',
      offerings: [
        'VA disability compensation claims and increases',
        'Appeals and Higher-Level Reviews',
        'Pension and Aid and Attendance',
        'Education benefits and GI Bill guidance',
        'Survivor and dependent benefits (DIC)',
        'Records requests and evidence gathering',
      ],
      outcomes: [
        { stat: '3,900+', label: 'claims filed since 2009' },
        { stat: '92%', label: 'first-time approval rate' },
        { stat: '$0', label: 'cost to every veteran' },
      ],
      subPrograms: [
        {
          name: 'Disability Compensation',
          description: 'New claims, increases, and Higher-Level Reviews for service-connected conditions.',
        },
        {
          name: 'Pension and Aid & Attendance',
          description: 'Income-based pension for wartime veterans, plus Aid & Attendance for those needing daily help.',
        },
        {
          name: 'Education and GI Bill',
          description: 'Chapter 33/35 benefits, Vocational Rehabilitation, and school enrollment guidance.',
        },
        {
          name: 'Dependency and Indemnity Compensation (DIC)',
          description: 'Survivor and dependent benefits for families of veterans who died from a service-connected condition.',
        },
      ],
    },
    {
      slug: 'housing',
      icon: 'Home',
      title: 'Housing and Homelessness',
      short: 'Rapid rehousing, rental help, and homeless outreach.',
      description:
        'If you are about to lose your home or have nowhere to sleep tonight, call us. We find emergency beds, help with rent and deposits, and stay with you until you have a stable place to live.',
      detail:
        'Facing eviction or already living outside? Our housing navigators act fast and keep working with you until you are settled.',
      offerings: [
        'Emergency and transitional housing placement',
        'Rapid rehousing and move-in assistance',
        'Rental, deposit, and utility assistance',
        'Homeless outreach and street engagement',
        'HUD-VASH and SSVF referrals and coordination',
        'Landlord mediation and eviction prevention',
      ],
      outcomes: [
        { stat: '640+', label: 'veterans housed each year' },
        { stat: '24 hrs', label: 'average emergency response' },
        { stat: '88%', label: 'still housed after 12 months' },
      ],
      subPrograms: [
        {
          name: 'HUD-VASH',
          description: 'HUD-Veterans Affairs Supportive Housing: a rental voucher paired with ongoing case management.',
        },
        {
          name: 'SSVF Rapid Re-Housing',
          description: 'Supportive Services for Veteran Families: fast move-in assistance for veterans exiting or at risk of homelessness.',
        },
        {
          name: 'Emergency Shelter',
          description: 'Same-week placement into emergency shelter beds while a longer-term housing plan is built.',
        },
        {
          name: 'Transitional Housing',
          description: 'Structured, time-limited housing with case management on the path to a permanent lease.',
        },
      ],
    },
    {
      slug: 'employment',
      icon: 'Briefcase',
      title: 'Employment and Training',
      short: 'Career coaching, skills training, and hiring events.',
      description:
        'Employers need the skills you learned in the military. We help you put them on a resume, get training and certificates, and meet employers who want to hire veterans.',
      detail:
        'From your first resume to your job offer, our career team helps you find work that fits you, not just any job.',
      offerings: [
        'One-on-one career coaching and resume building',
        'Interview preparation and mock interviews',
        'Skills training and industry certifications',
        'Apprenticeship and on-the-job training placement',
        'Monthly hiring events and career fairs',
        'Small business and entrepreneurship guidance',
      ],
      outcomes: [
        { stat: '1,200+', label: 'veterans placed in jobs' },
        { stat: '80+', label: 'veteran-ready employer partners' },
        { stat: '$54k', label: 'average starting salary' },
      ],
      subPrograms: [
        {
          name: 'Career Coaching',
          description: 'One-on-one coaching to translate military experience into a civilian resume and career plan.',
        },
        {
          name: 'Skills Training and Certifications',
          description: 'Funded training toward industry-recognized credentials in high-demand trades and fields.',
        },
        {
          name: 'Apprenticeships',
          description: 'Paid, on-the-job training placements with veteran-ready employer partners.',
        },
        {
          name: 'Hiring Events',
          description: 'Monthly hiring events and career fairs connecting veterans directly with local employers.',
        },
      ],
    },
    {
      slug: 'mental-health',
      icon: 'HeartPulse',
      title: 'Mental Health and Wellness',
      short: 'Counseling, peer support, and crisis connection.',
      description:
        'Asking for help takes strength. We offer private counseling, support groups led by other veterans, and a direct line to crisis care when you need it.',
      detail:
        'You do not have to carry it alone. Our licensed counselors and veteran peer specialists will meet you where you are.',
      offerings: [
        'Confidential individual and family counseling',
        'PTSD, TBI, and moral injury support',
        'Peer support groups led by veterans',
        'Substance use recovery and referrals',
        'Warm handoff to the Veterans Crisis Line',
        'Wellness, mindfulness, and adaptive fitness programs',
      ],
      outcomes: [
        { stat: '5,100+', label: 'counseling sessions a year' },
        { stat: '30+', label: 'peer-led support groups' },
        { stat: '100%', label: 'confidential and judgment-free' },
      ],
      subPrograms: [
        {
          name: 'Individual Counseling',
          description: 'Confidential one-on-one sessions with licensed clinicians who understand military culture.',
        },
        {
          name: 'Peer Support Groups',
          description: 'Veteran-led groups for PTSD, grief, substance use recovery, and women veterans.',
        },
        {
          name: 'Family and Couples Counseling',
          description: 'Support for the people who serve alongside a veteran at home.',
        },
        {
          name: 'Adaptive Wellness',
          description: 'Mindfulness, adaptive fitness, and equine-assisted sessions with community partners.',
        },
      ],
    },
  ],

  // ── Impact stats (homepage) ───────────────────────────
  stats: [
    { value: '18,000+', label: 'Veterans served since 2009' },
    { value: '$26M', label: 'In benefits secured for veterans' },
    { value: '640+', label: 'Veterans housed every year' },
    { value: '1,200+', label: 'Careers launched' },
  ],

  // ── How we help (process) ─────────────────────────────
  process: [
    {
      step: '01',
      title: 'Reach out',
      description: 'Call, walk in, or send a message. Intake is free and there is no waitlist to get started.',
    },
    {
      step: '02',
      title: 'Meet your navigator',
      description: 'A dedicated navigator listens to your situation and builds a plan around your goals.',
    },
    {
      step: '03',
      title: 'Get connected',
      description: 'We connect you with benefits, housing, jobs, and care, all in one place.',
    },
    {
      step: '04',
      title: 'Move forward',
      description: 'We check in with you and keep helping until things are stable.',
    },
  ],

  // ── Testimonials (fictional veteran voices) ───────────
  // `branch` is an explicit key rather than something BranchBadge greps out of
  // `role`: the Spanish roles read "Ejército" and "Fuerza Aérea", which no
  // English regex will ever match, so pattern-matching the prose silently
  // downgraded three of four Spanish badges to the generic emblem.
  testimonials: ([
    {
      name: 'Ramona D.',
      branch: 'army',
      role: 'U.S. Army veteran',
      text: 'They found benefits I did not even know I qualified for and filed my claim in a week. I finally felt heard.',
    },
    {
      name: 'Marcus H.',
      branch: 'usmc',
      role: 'U.S. Marine Corps veteran',
      text: 'I was two days from losing my apartment. My housing navigator had a plan the same afternoon. I am still in my home.',
    },
    {
      name: 'Trevor P.',
      branch: 'navy',
      role: 'U.S. Navy veteran',
      text: 'The career team helped me turn my logistics experience into a real job. New salary, new start.',
    },
    {
      name: 'Alicia G.',
      branch: 'usaf',
      role: 'U.S. Air Force veteran',
      text: 'The peer group gave me people who get it. For the first time in years I did not feel alone.',
    },
    {
      name: 'Dana W.',
      branch: 'uscg',
      role: 'U.S. Coast Guard veteran',
      text: 'I walked in for help with one form and walked out with a counselor, a claim, and a plan. Nobody handed me off.',
    },
    {
      name: 'Curtis L.',
      branch: 'guard',
      role: 'California National Guard veteran',
      text: 'My wife came with me and they treated her like part of the mission. That mattered more than I expected.',
    },
  ] as Testimonial[]),

  // ── Recurring events ──────────────────────────────────
  // No literal dates: each event states the rule it repeats on, and
  // src/lib/events.ts resolves it against the build date.
  events: ([
    {
      id: 'job-fair',
      // Second Wednesday, every month.
      schedule: { kind: 'monthly', nth: 2, weekday: 3 },
      title: 'Regional Veterans Job Fair',
      time: '10:00\u00A0AM to 2:00\u00A0PM',
      location: 'Freedom Ridge Community Hall, Sacramento',
      category: 'Employment',
      registration: 'walk-in',
      description: 'Meet 40+ veteran-ready employers hiring on the spot. Bring your resume, or build one with us on site.',
    },
    {
      id: 'benefits-clinic',
      // Third Thursday, every month.
      schedule: { kind: 'monthly', nth: 3, weekday: 4 },
      title: 'VA Benefits and Claims Clinic',
      time: '9:00\u00A0AM to 12:00\u00A0PM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Benefits',
      registration: 'walk-in',
      description: 'Sit down with an accredited service officer to start or strengthen your VA claim. Walk-ins welcome.',
    },
    {
      id: 'family-wellness',
      // First Saturday of every third month, anchored to March.
      schedule: { kind: 'monthly', nth: 1, weekday: 6, interval: 3, anchorMonth: 2 },
      title: 'Family Wellness and Resource Day',
      time: '11:00\u00A0AM to 3:00\u00A0PM',
      location: 'Liberty Commons Park, Sacramento',
      category: 'Wellness',
      registration: 'walk-in',
      description: 'A free day for veterans and families: counseling info, adaptive fitness, food, and community.',
    },
    {
      id: 'housing-workshop',
      // Last Friday, every month.
      schedule: { kind: 'monthly', nth: -1, weekday: 5 },
      title: 'Housing Stability Workshop',
      time: '2:00\u00A0PM to 4:00\u00A0PM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Housing',
      registration: 'rsvp',
      description: 'Learn your rights as a tenant, how rapid rehousing works, and how to prevent eviction before it starts.',
    },
    {
      id: 'peer-breakfast',
      // First Tuesday, every month.
      schedule: { kind: 'monthly', nth: 1, weekday: 2 },
      title: 'Coffee and Connections Peer Breakfast',
      time: '8:00\u00A0AM to 9:30\u00A0AM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Wellness',
      registration: 'walk-in',
      description: 'An informal veteran-led breakfast. No agenda and no sign-up sheet, just coffee and people who understand.',
    },
    {
      id: 'women-veterans-circle',
      // Fourth Thursday, every month.
      schedule: { kind: 'monthly', nth: 4, weekday: 4 },
      title: 'Women Veterans Circle',
      time: '6:00\u00A0PM to 7:30\u00A0PM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Wellness',
      registration: 'rsvp',
      description: 'A peer support circle for women veterans, led by women veterans. Childcare available with advance notice.',
    },
  ] as SiteEvent[]),

  // ── News and stories ──────────────────────────────────
  // `schedule` is a relative rule so the newest story is always a few days old,
  // never a frozen date that ages into looking abandoned.
  news: ([
    {
      slug: 'a-new-lease-marcus-road-home',
      schedule: { kind: 'relative', daysAgo: 6 },
      category: 'Housing',
      title: 'A new lease and a new start: one veteran on the road home',
      excerpt:
        'Two days from an eviction notice, a Marine Corps veteran walked into our lobby. Six weeks later he had keys, a payment plan, and a landlord willing to vouch for him.',
      author: 'Janet Okoye, Director of Housing Services',
      readMinutes: 4,
      image: '/images/housing-hero-tents.webp',
      body: [
        'Marcus came in on a Thursday afternoon with a three-day notice folded in his jacket pocket. He had been current on rent for four years. Then a scheduling change at work cut his hours, and two months later the arithmetic stopped working.',
        'Our housing navigator did two things that same afternoon. She called the property manager to ask for a hold while a plan came together, and she pulled Marcus into the same-week emergency assistance queue. Neither step required him to prove he deserved help, and neither waited on a completed file.',
        'Within six weeks, back rent was cleared through our rental assistance fund, his hours were restored with help from a career coach who intervened with his employer, and the property manager agreed to stay in the relationship rather than start over with a new tenant. That last part matters more than people expect: a landlord who has been treated as a partner tends to pick up the phone the next time.',
        'Marcus is still in the same apartment. He checks in with his navigator once a month, which is standard for everyone who comes through rapid rehousing. Staying housed is not a single event, it is a year of small course corrections after the crisis is over.',
      ],
    },
    {
      slug: 'employer-partners-hiring-network',
      schedule: { kind: 'relative', daysAgo: 19 },
      category: 'Employment',
      title: 'Twelve new employer partners join the hiring network',
      excerpt:
        'Our employer network crossed 80 partners this quarter, adding trades, logistics, and healthcare employers who interview veterans on site at the monthly job fair.',
      author: 'Sam Reyes, Director of Employment Programs',
      readMinutes: 3,
      image: '/images/employment-hero-training.webp',
      body: [
        'Twelve employers joined the Freedom Ridge hiring network this quarter, bringing the total past eighty. The new partners skew toward skilled trades, warehouse and logistics operations, and regional healthcare systems, which together account for most of the openings our career team sees filled within thirty days.',
        'Being a partner is a commitment, not a logo placement. Partners agree to interview qualified veteran candidates on site at the monthly job fair, to give our career coaches direct feedback when a candidate is not selected, and to translate their own job descriptions out of internal jargon so a transitioning service member can tell whether they qualify.',
        'That feedback loop is the part employers underestimate. When a hiring manager tells a coach exactly why a candidate stalled, the next five candidates arrive better prepared. Over a year, that has moved our thirty-day placement rate more than any single resume workshop.',
        'If your company hires in the Sacramento region, the partnership interest form takes about five minutes and there is no cost to join.',
      ],
    },
    {
      slug: 'claim-taking-longer-than-expected',
      schedule: { kind: 'relative', daysAgo: 34 },
      category: 'Benefits',
      title: 'Claim taking longer than you expected? Here is what to do',
      excerpt:
        'Waiting on a decision is the hardest part of a VA claim. Our accredited officers explain what actually moves a file forward, and what quietly stalls one.',
      author: 'Carlos Marrero, Director of Benefits',
      readMinutes: 5,
      image: '/images/benefits-claims-hero-paperwork.webp',
      body: [
        'The most common question at our benefits clinic is some version of "why is this taking so long?" The honest answer is that most delays trace back to evidence rather than queue position, and evidence is the part you and your service officer can still influence after a claim is filed.',
        'Three things reliably stall a file. Missing private medical records, because the VA will request them but will not chase them indefinitely. A missed examination appointment, which can close a claim outright. And a nexus that is implied rather than stated, where the record shows a condition but nothing connects it to service.',
        'Three things reliably help. Submitting private records yourself rather than waiting on a release. Keeping a symptom log with dates, because a reviewer can read a log far faster than a stack of visit notes. And answering VA correspondence inside the stated window even when the answer is "I am still gathering that."',
        'If your claim has been pending longer than the current average for its type, bring the correspondence to a clinic. An accredited officer can read the file status, tell you which of the above applies, and file a Higher-Level Review if a decision came back wrong. There is no charge for any of it, and you never pay a percentage of an award to anyone at Freedom Ridge.',
      ],
    },
    {
      slug: 'peer-support-expands-four-nights',
      schedule: { kind: 'relative', daysAgo: 52 },
      category: 'Mental Health',
      title: 'Peer support groups expand to four nights a week',
      excerpt:
        'Demand outgrew the room. Veteran-led groups now run Monday through Thursday, with a dedicated women veterans circle and a new group for caregivers.',
      author: 'Wayne Foster, Lead Peer Support Specialist',
      readMinutes: 3,
      image: '/images/mental-health-hero-therapy.webp',
      body: [
        'For most of last year our peer groups met twice a week and the room was full. People were sitting on the radiator. That is a good problem and a real one, because a group that feels crowded stops feeling safe, and a group that does not feel safe stops working.',
        'Groups now run Monday through Thursday. Monday and Wednesday remain open groups, meaning anyone can walk in without contacting us first. Tuesday is the caregivers group, which is new, and which exists because the person driving a veteran to appointments is carrying something too. Thursday is the women veterans circle.',
        'Every group is led by a veteran, not a clinician. Our clinical team is down the hall and available, and a peer leader will walk someone to that door when it is the right call, but the room itself belongs to people who have been where you are sitting.',
        'There is no intake requirement and no cost. Show up, or call ahead if you would rather someone meet you at the door the first time.',
      ],
    },
    {
      slug: 'where-every-dollar-went',
      schedule: { kind: 'relative', daysAgo: 74 },
      category: 'Organization',
      title: 'Where every dollar went last year',
      excerpt:
        'Our annual report and Form 990 are published in full. Here is the short version: 84 cents of every dollar went directly to veteran programs.',
      author: 'Mei Tanaka, Grants and Development Manager',
      readMinutes: 4,
      image: '/images/about-hero-flag.webp',
      body: [
        'Every year we publish the full annual report and the Form 990 rather than a summary with the uncomfortable parts removed. Both are linked from the transparency page, and both are worth more of your attention than this article.',
        'The headline number: 84 cents of every dollar went directly to veteran programs. Nine cents went to fundraising, which is what generates the next year of program funding, and seven cents went to administration, which is what keeps the doors open and the audit clean.',
        'Program spending broke down about as you would expect from the demand we see. Housing assistance was the largest single line, followed by benefits and claims staffing, then mental health services, then employment programs. Housing is expensive because rent is expensive, and because keeping someone housed for a year costs far less than rehousing them twice.',
        'We are audited annually by an independent firm, and our board reviews the budget quarterly in public session. Meeting agendas and approved minutes are posted on the notices page before and after each meeting.',
      ],
    },
  ] as SiteNews[]),

  // ── FAQ ───────────────────────────────────────────────
  faqs: [
    {
      question: 'How much do your services cost?',
      answer:
        'Nothing. Every service at Freedom Ridge Veterans Resource Center is provided free of charge to veterans, service members, and eligible family members. We are funded by grants and community donations.',
    },
    {
      question: 'Do I need a specific discharge status to get help?',
      answer:
        'Many of our services are available regardless of discharge status, and we can help you understand or upgrade a discharge that is limiting your benefits. When in doubt, reach out and we will figure it out together.',
    },
    {
      question: 'Are you part of the VA?',
      answer:
        'No. We are an independent 501(c)(3) nonprofit. We work alongside the VA and are staffed by VA-accredited service officers, but we are veteran-run and community-funded, not a government office.',
    },
    {
      question: 'Can family members and caregivers get help too?',
      answer:
        'Yes. Spouses, dependents, survivors, and caregivers are welcome. Many benefits, counseling, and support programs extend to military families.',
    },
    {
      question: 'How fast can I be seen?',
      answer:
        'Intake is same-week and often same-day. Emergency housing and crisis needs are handled immediately. There is no waitlist just to get started.',
    },
    {
      question: 'What should I bring to my first visit?',
      answer:
        'If you have them, bring your DD-214, any VA correspondence, and a photo ID. If you do not have these, come anyway. We can help you request the records you need.',
    },
  ],

  // ── Team (fictional) ──────────────────────────────────
  team: [
    {
      name: 'Denise Whitfield',
      role: 'Executive Director, U.S. Army veteran',
      initials: 'DW',
      photo: '/images/team/denise-whitfield.webp',
      bio: 'Twenty-two years in the Army, the last eight running installation family programs. Denise took over Freedom Ridge in 2016 and still keeps two intake hours a week on her calendar, because she does not trust leadership that never sits at the front desk.',
    },
    {
      name: 'Carlos Marrero',
      role: 'Director of Benefits, VA-Accredited Officer',
      initials: 'CM',
      photo: '/images/team/carlos-marrero.webp',
      bio: 'A VA-accredited service officer since 2011 who has personally filed more than 1,400 claims. Carlos trains every new officer on the same rule: read the whole file before you touch a form.',
    },
    {
      name: 'Janet Okoye',
      role: 'Director of Housing Services',
      initials: 'JO',
      photo: '/images/team/janet-okoye.webp',
      bio: 'Came out of county continuum-of-care work with a landlord contact list she still uses. Janet built our rapid rehousing program around one idea: the fastest way to house someone is to be a property manager’s easiest phone call.',
    },
    {
      name: 'Sam Reyes',
      role: 'Director of Employment Programs',
      initials: 'SR',
      photo: '/images/team/sam-reyes.webp',
      bio: 'A former corporate recruiter who got tired of watching qualified veterans screened out by keyword filters. Sam runs the employer network and the monthly job fair, and debriefs partners on every candidate they pass over.',
    },
    {
      name: 'Dr. Priya Anand',
      role: 'Clinical Director, Licensed Psychologist',
      initials: 'PA',
      photo: '/images/team/priya-anand.webp',
      bio: 'Licensed psychologist specializing in PTSD and moral injury, with a decade in a VA medical center before joining us. Priya supervises the clinical team and keeps the warm-handoff protocol to the Veterans Crisis Line current.',
    },
    {
      name: 'Wayne Foster',
      role: 'Lead Peer Support Specialist, U.S. Navy veteran',
      initials: 'WF',
      photo: '/images/team/wayne-foster.webp',
      bio: 'Twelve years in the Navy, and four years sober when he started volunteering here. Wayne now trains every peer leader we certify and runs the Monday open group he first walked into as a participant.',
    },
    {
      name: 'Karen Sullivan',
      role: 'Director of Community Partnerships',
      initials: 'KS',
      photo: '/images/team/karen-sullivan.webp',
      bio: 'Builds the landlord, employer, and civic partnerships the programs run on. Karen’s standing challenge to any partner is to name one barrier they control and remove it this quarter.',
    },
    {
      name: 'Mei Tanaka',
      role: 'Grants and Development Manager',
      initials: 'MT',
      photo: '/images/team/mei-tanaka.webp',
      bio: 'Writes the grants and publishes the annual report. Mei is the reason our Form 990 goes up the same week it is filed rather than the following spring.',
    },
  ],

  // ── Board of directors (fictional) ────────────────────
  board: [
    { name: 'Gloria Vance', role: 'Board Chair', affiliation: 'U.S. Army veteran, retired county administrator' },
    { name: 'Ellis Booker', role: 'Vice Chair', affiliation: 'U.S. Marine Corps veteran, construction executive' },
    { name: 'Nadia Farrell', role: 'Treasurer', affiliation: 'Certified public accountant' },
    { name: 'Terrence Mabry', role: 'Secretary', affiliation: 'U.S. Navy veteran, attorney' },
    { name: 'Hannah Ruiz', role: 'Director', affiliation: 'Nurse practitioner, regional health system' },
    { name: 'Paul Okonjo', role: 'Director', affiliation: 'U.S. Air Force veteran, logistics director' },
    { name: 'Sylvia Brandt', role: 'Director', affiliation: 'Community housing advocate' },
  ],

  // ── Financial transparency (fictional) ────────────────
  financials: {
    revenue: '$4.8M',
    expenses: '$4.5M',
    breakdown: [
      { label: 'Veteran programs and services', percent: 84 },
      { label: 'Fundraising', percent: 9 },
      { label: 'Administration', percent: 7 },
    ],
    programSplit: [
      { label: 'Housing and homelessness', percent: 38 },
      { label: 'Benefits and claims', percent: 26 },
      { label: 'Mental health and wellness', percent: 21 },
      { label: 'Employment and training', percent: 15 },
    ],
    auditNote:
      'Audited annually by an independent accounting firm. The board reviews the budget quarterly in public session.',
  },

  values: [
    { icon: 'ShieldCheck', title: 'No wrong door', text: 'However you reach us, we help. If it is not our program, we will walk you to the one that fits.' },
    { icon: 'Users', title: 'Veteran-led', text: 'Most of our team has worn the uniform. We lead with lived experience and mutual respect.' },
    { icon: 'Lock', title: 'Confidential', text: 'Your story stays private. We protect your trust as carefully as your information.' },
    { icon: 'Handshake', title: 'Whole-person care', text: 'Benefits, housing, work, and health are connected. We treat the whole person, not one form.' },
  ],

  // ── External resource directory (real public resources) ─
  resources: [
    {
      category: 'Crisis and immediate help',
      items: [
        { name: 'Veterans Crisis Line', desc: 'Dial 988 then press 1, or text 838255. Free, confidential, 24/7.', url: 'https://www.veteranscrisisline.net/' },
        { name: '988 Suicide and Crisis Lifeline', desc: 'Call or text 988 for anyone in emotional distress.', url: 'https://988lifeline.org/' },
        { name: 'National Call Center for Homeless Veterans', desc: 'Call 1-877-424-3838, 24/7 support for veterans at risk of homelessness.', url: 'https://www.va.gov/homeless/nationalcallcenter.asp' },
      ],
    },
    {
      category: 'Benefits and claims',
      items: [
        { name: 'VA.gov', desc: 'Official U.S. Department of Veterans Affairs benefits portal.', url: 'https://www.va.gov/' },
        { name: 'VA Disability Compensation', desc: 'Learn about and apply for disability benefits.', url: 'https://www.va.gov/disability/' },
        { name: 'eBenefits and My HealtheVet', desc: 'Manage your VA benefits and health records online.', url: 'https://www.myhealth.va.gov/' },
        { name: 'Military Service Records and DD-214', desc: 'Request military service records and replacement discharge paperwork.', url: 'https://www.archives.gov/veterans/military-service-records' },
      ],
    },
    {
      category: 'Housing',
      items: [
        { name: 'HUD-VASH Program', desc: 'Housing vouchers paired with VA case management.', url: 'https://www.va.gov/homeless/hud-vash.asp' },
        { name: 'SSVF (Supportive Services for Veteran Families)', desc: 'Rapid rehousing and homelessness prevention.', url: 'https://www.va.gov/homeless/ssvf/' },
        { name: 'VA Home Loan Program', desc: 'VA-backed home loans, refinancing, and help avoiding foreclosure.', url: 'https://www.va.gov/housing-assistance/home-loans/' },
      ],
    },
    {
      category: 'Employment and education',
      items: [
        { name: 'VA Education and GI Bill', desc: 'Education benefits, including the Post-9/11 GI Bill.', url: 'https://www.va.gov/education/' },
        { name: 'VA Veteran Readiness and Employment', desc: 'Career support and training for veterans with service-connected disabilities.', url: 'https://www.va.gov/careers-employment/vocational-rehabilitation/' },
        { name: 'National Resource Directory', desc: 'A searchable directory of vetted veteran and military resources.', url: 'https://nrd.gov/' },
        { name: 'CalVet Veterans Services', desc: 'California state benefits, including property tax exemptions and college fee waivers.', url: 'https://www.calvet.ca.gov/' },
      ],
    },
    {
      category: 'Mental health',
      items: [
        { name: 'VA Mental Health', desc: 'Mental health services and how to access them through the VA.', url: 'https://www.mentalhealth.va.gov/' },
        { name: 'Vet Centers (Readjustment Counseling)', desc: 'Community-based counseling for combat veterans and families.', url: 'https://www.va.gov/find-locations/?facilityType=vet_center' },
        { name: 'Make the Connection', desc: 'Veteran stories and resources for mental health challenges.', url: 'https://www.maketheconnection.net/' },
      ],
    },
    {
      category: 'Families and caregivers',
      items: [
        { name: 'VA Caregiver Support Program', desc: 'Training, respite, and stipends for family caregivers of veterans.', url: 'https://www.caregiver.va.gov/' },
        { name: 'Military OneSource', desc: 'Confidential support and resources for service members and their families.', url: 'https://www.militaryonesource.mil/' },
      ],
    },
  ],

  ways: [
    { icon: 'HeartHandshake', title: 'Donate', text: 'Your gift funds free benefits help, emergency housing, and counseling. Every dollar stays local.', href: '/donate/' },
    { icon: 'Clock', title: 'Volunteer', text: 'Mentor a veteran, staff an event, or lend a professional skill. We have a role that fits your time.', href: '/volunteer/' },
    { icon: 'Building2', title: 'Partner or hire', text: 'Employers, landlords, and businesses: join our network and open doors for those who served.', href: '/partners/' },
  ],

  // ── Giving options (donate page) ──────────────────────
  givingWays: [
    { icon: 'HeartHandshake', title: 'One-time or monthly gift', text: 'Monthly gifts are the most useful kind we receive. They let us commit rental assistance before a crisis, not after.' },
    { icon: 'Building2', title: 'Employer matching', text: 'Many employers match charitable gifts dollar for dollar. Ask your HR team, and send us the match form.' },
    { icon: 'FileText', title: 'Donor-advised funds and stock', text: 'Gifts of appreciated stock or a DAF grant can carry a tax advantage over cash. Our development team can help.' },
    { icon: 'ShieldCheck', title: 'Legacy and estate giving', text: 'Naming Freedom Ridge in a will or beneficiary designation funds veteran services for the next generation.' },
    { icon: 'Handshake', title: 'In-kind donations', text: 'Move-in kits, gift cards for gas and groceries, and new household goods go directly to veterans leaving homelessness.' },
    { icon: 'Users', title: 'Host a drive', text: 'Workplaces, congregations, and student groups run supply drives for us year round. We will send the list.' },
  ],

  // ── Volunteer roles ───────────────────────────────────
  volunteerRoles: [
    {
      title: 'Peer mentor',
      commitment: '4 hours a month, 6 month minimum',
      text: 'Veterans mentoring veterans through a benefits claim, a job search, or a first year in a new home. Training provided.',
      veteranOnly: true,
    },
    {
      title: 'Front desk and intake greeter',
      commitment: 'One 4 hour shift a week',
      text: 'The first face someone sees. You will welcome walk-ins, help with paperwork, and get people to the right navigator.',
      veteranOnly: false,
    },
    {
      title: 'Event crew',
      commitment: 'Occasional, event by event',
      text: 'Setup, registration, and teardown at job fairs, wellness days, and community events. The easiest way to start.',
      veteranOnly: false,
    },
    {
      title: 'Career and resume coach',
      commitment: '2 to 4 hours a month',
      text: 'Hiring managers, recruiters, and HR professionals: run mock interviews and review resumes with job-seeking veterans.',
      veteranOnly: false,
    },
    {
      title: 'Transportation driver',
      commitment: 'Flexible, scheduled in advance',
      text: 'Drive veterans to VA appointments, interviews, and housing viewings. Valid license and clean record required.',
      veteranOnly: false,
    },
    {
      title: 'Pro bono professional',
      commitment: 'By case',
      text: 'Attorneys, accountants, IT professionals, and licensed clinicians who can take a case or a project at no charge.',
      veteranOnly: false,
    },
  ],

  // ── Partner network (fictional) ───────────────────────
  partnerTypes: [
    {
      icon: 'Briefcase',
      title: 'Employers',
      text: 'Interview veteran candidates on site at our monthly job fair, and give our coaches honest feedback when a candidate is not selected.',
      asks: [
        'Commit to interviewing qualified veteran candidates',
        'Send a recruiter to the monthly job fair',
        'Translate job descriptions out of internal jargon',
      ],
    },
    {
      icon: 'Home',
      title: 'Landlords and property managers',
      text: 'Housing a veteran through our program means guaranteed deposits, a case manager on speed dial, and mediation before problems become evictions.',
      asks: [
        'Hold a unit for a referred veteran when one comes open',
        'Call our navigator before serving a notice',
        'Consider applicants who hold a housing voucher',
      ],
    },
    {
      icon: 'Handshake',
      title: 'Community and faith partners',
      text: 'Congregations, service clubs, and neighborhood groups run supply drives, staff events, and refer veterans who would never call a nonprofit first.',
      asks: [
        'Host a move-in kit or supply drive',
        'Share our crisis and intake information with your members',
        'Sponsor a wellness day or job fair',
      ],
    },
    {
      icon: 'HeartPulse',
      title: 'Clinical and service providers',
      text: 'Clinics, legal aid offices, and county agencies that accept warm handoffs and send them back the other way.',
      asks: [
        'Accept referrals with a named point of contact',
        'Join the quarterly coordinated-entry case conference',
        'Offer reduced-fee or pro bono capacity where you can',
      ],
    },
  ],

  // Fictional partner organizations, grouped by the type keys above.
  partners: ([
    { name: 'Ridgeline Logistics', type: 'employer' },
    { name: 'Capitol Valley Health', type: 'employer' },
    { name: 'Sutter Gate Manufacturing', type: 'employer' },
    { name: 'Delta Line Electric', type: 'employer' },
    { name: 'American River Builders', type: 'employer' },
    { name: 'Northgate Transit Group', type: 'employer' },
    { name: 'Liberty Commons Residential', type: 'housing' },
    { name: 'Oakfield Property Partners', type: 'housing' },
    { name: 'Cordova Family Housing', type: 'housing' },
    { name: 'Elk Grove Rental Collective', type: 'housing' },
    { name: 'Sacramento Veterans Legal Aid', type: 'community' },
    { name: 'Grace Chapel Outreach', type: 'community' },
    { name: 'Foothill Rotary Club', type: 'community' },
    { name: 'Central Valley Food Alliance', type: 'community' },
  ] as { name: string; type: PartnerKind }[]),

  // ── Public notices and meeting agendas (fictional demo content) ─
  // `when: 'next'` resolves to the upcoming occurrence, 'latest' to the most
  // recent past one. Titles carry {q}, {y}, and {month} placeholders filled in
  // from the resolved date, so a quarterly agenda names its own quarter without
  // anyone editing the string every three months.
  notices: ([
    {
      id: 'board-agenda',
      title: 'Q{q} {y} Board of Directors Meeting Agenda',
      // Second Wednesday of Feb / May / Aug / Nov.
      schedule: { kind: 'monthly', nth: 2, weekday: 3, interval: 3, anchorMonth: 1 },
      when: 'next',
      category: 'agenda',
      summary: 'Quarterly public board meeting covering the budget review, program updates, and a community comment period.',
      fileUrl: '/documents/notices/2026-08-board-meeting-agenda.pdf',
    },
    {
      id: 'board-minutes',
      title: 'Board of Directors Meeting Minutes, {month} {y}',
      schedule: { kind: 'monthly', nth: 2, weekday: 3, interval: 3, anchorMonth: 1 },
      when: 'latest',
      category: 'agenda',
      summary: 'Approved minutes from the most recent quarterly board meeting, including the budget review and program reports.',
      fileUrl: '/documents/notices/2026-11-board-meeting-agenda.pdf',
    },
    {
      id: 'advisory-minutes',
      title: 'Community Advisory Board Meeting Minutes, {month} {y}',
      // Third Thursday of Mar / Jun / Sep / Dec.
      schedule: { kind: 'monthly', nth: 3, weekday: 4, interval: 3, anchorMonth: 2 },
      when: 'latest',
      category: 'agenda',
      summary: 'Approved minutes from the Community Advisory Board, including updates on the employment partnership pilot.',
      fileUrl: '/documents/notices/2026-06-advisory-board-minutes.pdf',
    },
    {
      id: 'nondiscrimination',
      title: 'Annual Public Notice of Nondiscrimination',
      schedule: { kind: 'annual', month: 1, day: 5 },
      when: 'latest',
      category: 'notice',
      summary: 'Freedom Ridge VRC does not discriminate on the basis of race, color, national origin, sex, age, or disability in its programs and services.',
      fileUrl: '/documents/notices/2026-nondiscrimination-notice.pdf',
    },
    {
      id: 'extended-hours',
      title: 'Public Notice: Extended Saturday Intake Hours',
      schedule: { kind: 'annual', month: 5, day: 1 },
      when: 'latest',
      category: 'notice',
      summary: 'Walk-in intake is available Saturdays 9:00\u00A0AM to 1:00\u00A0PM by appointment.',
      fileUrl: '/documents/notices/2026-05-extended-hours-notice.pdf',
    },
  ] as SiteNotice[]),

  // ── Downloadable forms library (fictional demo content) ─
  forms: [
    {
      name: 'New Client Intake Form',
      description: 'Start here for any service: benefits, housing, employment, or mental health support.',
      slug: 'new-client-intake',
      fileUrl: '/documents/forms/new-client-intake-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Release of Information Authorization',
      description: 'Authorizes our team to request or share records on your behalf with the VA or other providers.',
      slug: 'release-of-information',
      fileUrl: '/documents/forms/release-of-information-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Volunteer Application',
      description: 'Apply to mentor a veteran, staff an event, or support our programs as a volunteer.',
      slug: 'volunteer-application',
      fileUrl: '/documents/forms/volunteer-application-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Donation Pledge Form',
      description: 'Make a one-time or recurring pledge to support free veteran services.',
      slug: 'donation-pledge',
      fileUrl: '/documents/forms/donation-pledge-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Landlord and Employer Partnership Interest Form',
      description: 'For landlords and employers who want to open doors for veterans in housing or hiring.',
      slug: 'partnership-interest',
      fileUrl: '/documents/forms/partnership-interest-form.pdf',
      fileType: 'PDF',
    },
  ],

  social: {
    facebook: 'https://facebook.com/freedomridgevrc',
    instagram: 'https://instagram.com/freedomridgevrc',
    linkedin: 'https://linkedin.com/company/freedomridgevrc',
  },
};

export type SiteConfig = typeof siteConfig;

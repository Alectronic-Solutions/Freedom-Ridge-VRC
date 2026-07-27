// ============================================================
// FICTIONAL DEMO CONTENT
// Freedom Ridge Veterans Resource Center is an invented 501(c)(3)
// nonprofit for demonstration purposes. All names, addresses, phone
// numbers, staff, and statistics are fictional. Swapping in a real
// client is a single-file change.
//
// EXCEPTION: The Veterans Crisis Line (988 press 1 / text 838255) is a
// real public resource and must remain accurate.
// ============================================================

export const siteConfig = {
  name: 'Freedom Ridge Veterans Resource Center',
  shortName: 'Freedom Ridge VRC',
  tagline: 'Every veteran deserves a path forward',
  mission:
    'Freedom Ridge Veterans Resource Center helps veterans, service members, and military families navigate benefits, secure stable housing, build careers, and access mental health care. One team, every step, no wrong door.',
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
    street: '1450 Liberty Commons Drive, Suite 200',
    city: 'Sacramento',
    region: 'CA',
    postalCode: '95814',
    full: '1450 Liberty Commons Drive, Suite 200, Sacramento, CA 95814',
  },
  hours: [
    { day: 'Monday to Thursday', time: '8:00 AM to 6:00 PM' },
    { day: 'Friday', time: '8:00 AM to 4:00 PM' },
    { day: 'Saturday', time: '9:00 AM to 1:00 PM (by appointment)' },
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
    callNote: 'then press 1',
    callHref: '988',
    text: '838255',
    chatUrl: 'https://www.veteranscrisisline.net/get-help-now/chat/',
  },

  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'Eligibility', href: '/eligibility/' },
    { label: 'Resources', href: '/resources/' },
    { label: 'Events', href: '/events/' },
    { label: 'About', href: '/about/' },
    { label: 'Get Involved', href: '/get-involved/' },
    { label: 'Contact', href: '/contact/' },
  ],

  // Rotating hero phrases
  heroPhrases: ['benefits.', 'housing.', 'a career.', 'care that lasts.', 'a community.'],

  // ── Four service pillars ──────────────────────────────
  services: [
    {
      slug: 'benefits-claims',
      icon: 'FileText',
      title: 'Benefits and Claims Help',
      short: 'Free, accredited help filing and appealing VA claims.',
      description:
        'Our accredited service officers help you understand what you have earned and file it correctly the first time, from disability compensation to pension, education, and survivor benefits.',
      detail:
        'Filing a VA claim can feel like a maze. Our team walks with you through every form, deadline, and appeal so nothing is left on the table.',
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
        'No veteran should sleep outside. We provide emergency placement, rapid rehousing, rental and deposit assistance, and case management to help you stay housed for good.',
      detail:
        'Whether you are facing eviction or already unsheltered, our housing navigators move fast and stay with you until you are stable.',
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
        'Your service built skills employers need. We help you translate them into a civilian career through coaching, credentials, and direct connections to veteran-ready employers.',
      detail:
        'From resume to offer letter, our career team and employer partners help you land work that fits, not just any job.',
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
        'Healing is strength. We offer confidential counseling, peer support groups led by fellow veterans, and warm connections to crisis care whenever you need it.',
      detail:
        'You do not have to carry it alone. Our licensed clinicians and veteran peer specialists meet you where you are.',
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
      description: 'We coordinate benefits, housing, career, and care services under one roof, no wrong door.',
    },
    {
      step: '04',
      title: 'Move forward',
      description: 'We stay with you through follow-up and check-ins until you are stable and thriving.',
    },
  ],

  // ── Testimonials (fictional veteran voices) ───────────
  testimonials: [
    {
      name: 'Ramona D.',
      role: 'U.S. Army veteran',
      text: 'They found benefits I did not even know I qualified for and filed my claim in a week. I finally felt heard.',
    },
    {
      name: 'Marcus H.',
      role: 'U.S. Marine Corps veteran',
      text: 'I was two days from losing my apartment. My housing navigator had a plan the same afternoon. I am still in my home.',
    },
    {
      name: 'Trevor P.',
      role: 'U.S. Navy veteran',
      text: 'The career team helped me turn my logistics experience into a real job. New salary, new start.',
    },
    {
      name: 'Alicia G.',
      role: 'U.S. Air Force veteran',
      text: 'The peer group gave me people who get it. For the first time in years I did not feel alone.',
    },
  ],

  // ── Upcoming events (fictional) ───────────────────────
  events: [
    {
      date: '2026-08-12',
      title: 'Regional Veterans Job Fair',
      time: '10:00 AM to 2:00 PM',
      location: 'Freedom Ridge Community Hall, Sacramento',
      category: 'Employment',
      description: 'Meet 40+ veteran-ready employers hiring on the spot. Bring your resume, or build one with us on site.',
    },
    {
      date: '2026-08-20',
      title: 'VA Benefits and Claims Clinic',
      time: '9:00 AM to 12:00 PM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Benefits',
      description: 'Sit down with an accredited service officer to start or strengthen your VA claim. Walk-ins welcome.',
    },
    {
      date: '2026-09-05',
      title: 'Family Wellness and Resource Day',
      time: '11:00 AM to 3:00 PM',
      location: 'Liberty Commons Park, Sacramento',
      category: 'Wellness',
      description: 'A free day for veterans and families: counseling info, adaptive fitness, food, and community.',
    },
    {
      date: '2026-09-18',
      title: 'Housing Stability Workshop',
      time: '2:00 PM to 4:00 PM',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Housing',
      description: 'Learn your rights as a tenant, how rapid rehousing works, and how to prevent eviction before it starts.',
    },
  ],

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
    { name: 'Denise Whitfield', role: 'Executive Director, U.S. Army veteran', initials: 'DW', photo: '/images/team/denise-whitfield.webp' },
    { name: 'Carlos Marrero', role: 'Director of Benefits, VA-Accredited Officer', initials: 'CM', photo: '/images/team/carlos-marrero.webp' },
    { name: 'Janet Okoye', role: 'Director of Housing Services', initials: 'JO', photo: '/images/team/janet-okoye.webp' },
    { name: 'Sam Reyes', role: 'Director of Employment Programs', initials: 'SR', photo: '/images/team/sam-reyes.webp' },
    { name: 'Dr. Priya Anand', role: 'Clinical Director, Licensed Psychologist', initials: 'PA', photo: '/images/team/priya-anand.webp' },
    { name: 'Wayne Foster', role: 'Lead Peer Support Specialist, U.S. Navy veteran', initials: 'WF', photo: '/images/team/wayne-foster.webp' },
    { name: 'Karen Sullivan', role: 'Director of Community Partnerships', initials: 'KS', photo: '/images/team/karen-sullivan.webp' },
    { name: 'Mei Tanaka', role: 'Grants and Development Manager', initials: 'MT', photo: '/images/team/mei-tanaka.webp' },
  ],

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
      ],
    },
    {
      category: 'Housing',
      items: [
        { name: 'HUD-VASH Program', desc: 'Housing vouchers paired with VA case management.', url: 'https://www.va.gov/homeless/hud-vash.asp' },
        { name: 'SSVF (Supportive Services for Veteran Families)', desc: 'Rapid rehousing and homelessness prevention.', url: 'https://www.va.gov/homeless/ssvf/' },
      ],
    },
    {
      category: 'Employment and education',
      items: [
        { name: 'VA Education and GI Bill', desc: 'Education benefits, including the Post-9/11 GI Bill.', url: 'https://www.va.gov/education/' },
        { name: 'VA Veteran Readiness and Employment', desc: 'Career support and training for veterans with service-connected disabilities.', url: 'https://www.va.gov/careers-employment/vocational-rehabilitation/' },
        { name: 'National Resource Directory', desc: 'A searchable directory of vetted veteran and military resources.', url: 'https://nrd.gov/' },
      ],
    },
    {
      category: 'Mental health',
      items: [
        { name: 'VA Mental Health', desc: 'Mental health services and how to access them through the VA.', url: 'https://www.mentalhealth.va.gov/' },
        { name: 'Vet Centers (Readjustment Counseling)', desc: 'Community-based counseling for combat veterans and families.', url: 'https://www.va.gov/find-locations/?facilityType=vet_center' },
      ],
    },
  ],

  ways: [
    { icon: 'HeartHandshake', title: 'Donate', text: 'Your gift funds free benefits help, emergency housing, and counseling. Every dollar stays local.' },
    { icon: 'Clock', title: 'Volunteer', text: 'Mentor a veteran, staff an event, or lend a professional skill. We have a role that fits your time.' },
    { icon: 'Building2', title: 'Partner or hire', text: 'Employers, landlords, and businesses: join our network and open doors for those who served.' },
  ],

  // ── Public notices and meeting agendas (fictional demo content) ─
  notices: [
    {
      title: 'Q3 2026 Board of Directors Meeting Agenda',
      date: '2026-08-12',
      category: 'agenda' as const,
      summary: 'Quarterly public board meeting covering the FY2026 budget review, new housing partnership, and community comment period.',
      fileUrl: '/documents/notices/2026-08-board-meeting-agenda.pdf',
    },
    {
      title: 'Community Advisory Board Meeting Minutes, June 2026',
      date: '2026-06-18',
      category: 'agenda' as const,
      summary: 'Approved minutes from the June Community Advisory Board meeting, including updates on the employment partnership pilot.',
      fileUrl: '/documents/notices/2026-06-advisory-board-minutes.pdf',
    },
    {
      title: 'Annual Public Notice of Nondiscrimination',
      date: '2026-01-05',
      category: 'notice' as const,
      summary: 'Freedom Ridge VRC does not discriminate on the basis of race, color, national origin, sex, age, or disability in its programs and services.',
      fileUrl: '/documents/notices/2026-nondiscrimination-notice.pdf',
    },
    {
      title: 'Public Notice: Extended Saturday Intake Hours',
      date: '2026-05-01',
      category: 'notice' as const,
      summary: 'Effective May 2026, walk-in intake is available Saturdays 9:00 AM to 1:00 PM by appointment.',
      fileUrl: '/documents/notices/2026-05-extended-hours-notice.pdf',
    },
    {
      title: 'Q4 2026 Board of Directors Meeting Agenda',
      date: '2026-11-10',
      category: 'agenda' as const,
      summary: 'Upcoming quarterly board meeting; agenda includes the annual audit report and 2027 program budget.',
      fileUrl: '/documents/notices/2026-11-board-meeting-agenda.pdf',
    },
  ],

  // ── Downloadable forms library (fictional demo content) ─
  forms: [
    {
      name: 'New Client Intake Form',
      description: 'Start here for any service: benefits, housing, employment, or mental health support.',
      fileUrl: '/documents/forms/new-client-intake-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Release of Information Authorization',
      description: 'Authorizes our team to request or share records on your behalf with the VA or other providers.',
      fileUrl: '/documents/forms/release-of-information-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Volunteer Application',
      description: 'Apply to mentor a veteran, staff an event, or support our programs as a volunteer.',
      fileUrl: '/documents/forms/volunteer-application-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Donation Pledge Form',
      description: 'Make a one-time or recurring pledge to support free veteran services.',
      fileUrl: '/documents/forms/donation-pledge-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Landlord and Employer Partnership Interest Form',
      description: 'For landlords and employers who want to open doors for veterans in housing or hiring.',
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

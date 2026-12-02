// All content for Suhas Dombale's site lives here. Change this file, not the components.
//
// Anything marked TODO is a placeholder: confirm it with Suhas before the site goes live.
// Never invent degrees, registrations, reviews or results. Leave a field empty ('') to hide it.

// Photos go in public/photos/ and are referenced by file name, e.g. 'suhas.jpg'.
// Empty string = a neutral placeholder is shown instead.
export const photos = {
  portrait: '',  // TODO: a clear, friendly photo of Suhas (shoulders up, plain background works best)
  work: '',      // TODO: photo of Suhas consulting with criminal lawyers (ask him; everyone in it must agree)
};

export const site = {
  name: 'Suhas Dombale',
  title: 'Psychologist & Therapist',        // TODO: use the exact title his qualification allows
  place: 'Maharashtra',                     // TODO: city / area of the practice

  // Shown at the very top until Suhas approves the site. Set to '' when it goes live.
  previewBanner: 'Concept preview · details, photos and reviews are placeholders until confirmed.',

  // Contact. Leave empty until he shares them; buttons then show a short "not set up yet" note.
  phone: '',          // TODO e.g. '+91 98xxxxxxx'
  whatsapp: '',       // TODO digits only with country code, e.g. '9198xxxxxxxx'
  email: '',          // TODO
  instagram: '',      // TODO handle without @, optional
  address: '',        // TODO clinic address; empty = online-only wording and no map
  mapsQuery: '',      // TODO e.g. 'Clinic name, Satara, Maharashtra' (used for the map)

  hero: {
    eyebrow: 'Individual therapy · In person & online',
    title: 'A calm, confidential space to talk things through.',
    lead: 'Support for anxiety, low mood, stress and the hard moments in between. Sessions are private, unhurried and paced around you.',
  },

  info: [
    { label: 'Sessions', value: 'In person · Online' },          // TODO confirm
    { label: 'Languages', value: 'Marathi · Hindi · English' },  // TODO confirm
    { label: 'Session length', value: '50 minutes' },            // TODO confirm
    { label: 'Hours', value: 'By appointment' },                  // TODO
  ],

  about: {
    tag: 'About',
    title: 'Hello, I’m Suhas.',
    // TODO: replace with 2–3 lines in his own words (why he does this work, how he works).
    text: [
      'I work with adults who are going through a difficult time, whether that is a long stretch of anxiety, a sudden loss, or a feeling that something is not right.',
      'Alongside individual therapy, I work with legal professionals on mental health in prisons, including suicide risk and prevention.',
    ],
    workCaption: 'Consulting with criminal lawyers on suicide prevention in prisons',
    approach: [
      { title: 'Confidential', text: 'What you share stays between us, within the limits explained in your first session.' },
      { title: 'No judgement', text: 'You can come as you are. There is no right way to start.' },
      { title: 'Evidence-based', text: 'Practical approaches with research behind them, adapted to you.' }, // TODO name his methods, e.g. CBT
    ],
  },

  // TODO: confirm every item with Suhas; remove anything he does not offer.
  specialities: [
    { title: 'Anxiety & stress', text: 'Worry, panic, overthinking, work and exam pressure.' },
    { title: 'Depression & low mood', text: 'Feeling stuck, low energy, loss of interest.' },
    { title: 'Suicidal thoughts & crisis support', text: 'Safety planning and steady support after a crisis.' },
    { title: 'Grief & loss', text: 'Bereavement, separation and sudden change.' },
    { title: 'Relationships & family', text: 'Conflict, communication and difficult transitions.' },
    { title: 'Forensic & prison mental health', text: 'Consultation for lawyers and institutions on risk and wellbeing in custody.' },
  ],

  // Qualifications: ONLY real ones, exactly as on his certificates.
  // While this list is empty, dashed placeholder rows are shown instead.
  // Example: { title: 'M.A. Clinical Psychology', where: 'University name', year: '2023' }
  qualifications: [],
  qualificationPlaceholders: ['Degree', 'Postgraduate degree / diploma', 'Registration (e.g. RCI, if applicable)', 'Training or certification'],

  steps: [
    { title: 'Send an enquiry', text: 'Use the form or WhatsApp. Just your name and a good time to call is enough.' },
    { title: 'A short call', text: 'We talk for a few minutes to see if I am the right fit, and fix a time.' },
    { title: 'Your first session', text: 'We go at your pace, agree on goals, and decide together how often to meet.' },
  ],
  fees: '', // TODO e.g. '₹1,000 per session'. Empty = "Shared on your first call".

  // Reviews: real ones only, shared with the client's written consent, initials only.
  // Prefer quoting his Google reviews. While empty, placeholder cards are shown.
  // Example: { text: '...', by: 'R.K.', source: 'Google review' }
  reviews: [],

  // Small "Website by" credit at the very bottom. Empty url = name shown without a link.
  // The link gets ?utm_source=... added so visits show up in your portfolio's analytics.
  builtBy: { name: 'Suraj Dombale', url: 'https://surajdombale.github.io/profile/', ref: 'suhasdombale' },

  // Shown near the form and in the footer. Keep it.
  crisis: {
    text: 'This website is not for emergencies. If you or someone you know is at immediate risk, call 112, or Tele-MANAS on 14416 (free, 24×7, many Indian languages).',
    numbers: [{ label: '112', tel: '112' }, { label: 'Tele-MANAS 14416', tel: '14416' }],
  },
};

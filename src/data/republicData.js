export const TICKER_ITEMS = [
  { label: 'Average commute', value: '12 minutes' },
  { label: 'Home for supper', value: '98.6%' },
  { label: 'Public approval', value: '104.2%' },
  { label: 'New apartments today', value: '14,820' },
  { label: 'Paid holidays', value: 'Dates assigned' },
  { label: 'Westgate turnout', value: '100% by breakfast' },
];

export const PARTY_ARTICLES = [
  {
    id: 'ballot',
    article: 'I',
    office: 'Office of Public Choice',
    title: 'Guided Democracy',
    copy: 'Every citizen has a vote. Tell us what would make life sweeter on your block. The Office of Public Choice matches your answers to a First Citizen and casts your ballot before the breakfast dishes are dry.',
    example: 'Last fall, Westgate asked for a later bus. The machine returned Mayor Bell for a sixth term.',
  },
  {
    id: 'liberty',
    article: 'II',
    office: 'Office of Civic Standing',
    title: 'Earned Liberty',
    copy: 'Serve your neighbors and earn a little more say at home. At Grade III you choose your day off. At Grade II you can approve a neighbor’s.',
    example: 'Mrs. Vale gave up twelve Sundays at the polling hall. She gets to keep the next one.',
  },
  {
    id: 'prosperity',
    article: 'III',
    office: 'Ministry of Better Living',
    title: 'Shared Prosperity',
    copy: 'We count prosperity in hours at home. Every family is entitled to a warm apartment near work and a clinic within walking distance. If your job moves, the Bureau gives you two paid days to follow it.',
    example: 'The mill moved to Sector 9 on Monday. By Wednesday the whole street was back together.',
  },
];

export const SECTORS = [
  {
    id: 'biosphere',
    name: 'Westgate Homes / Sectors 1 to 4',
    status: 'All families housed',
    desc: 'The last family on the waiting list moved in this morning. Block captains may now apply for an apartment with a balcony.',
  },
  {
    id: 'equilibrium',
    name: 'Factory District / Sectors 5 to 8',
    status: 'Second shift released early',
    desc: 'The new express bus gets parents to daycare by five. The Republic has moved closing time to five.',
  },
  {
    id: 'orbital',
    name: 'Sector 9 / Orbital Estates',
    status: 'Sunday visits approved',
    desc: 'The family shuttle now runs twice on Sundays. Please have your return ticket stamped before you hug.',
  },
];

// Highest grade first. Five answers worth 0 to 2 points each.
export const CIVIC_GRADES = [
  { grade: 'I', min: 9, reason: 'You’d trust the Council to speak for the whole district. The Council thinks you’d fit right in.', title: 'First Citizen', privilege: 'Choose your district and sit on the Council that sets everyone else’s hours.' },
  { grade: 'II', min: 7, reason: 'You’re comfortable putting the rules to work on your block. The Bureau has a spare clipboard with your name on it.', title: 'Block Captain', privilege: 'Claim an apartment with a balcony and approve your neighbors’ vacation requests.' },
  { grade: 'III', min: 4, reason: 'You’d work through official channels when they help and make room for a neighbor when they don’t.', title: 'Honored Citizen', privilege: 'Choose your own day off. Sunday is a popular choice.' },
  { grade: 'IV', min: 2, reason: 'You’d lend a hand before asking for a form. The Bureau appreciates the help and will mail you the form.', title: 'Service Citizen', privilege: 'Pick a morning or evening shift before the roster goes up.' },
  { grade: 'V', min: 0, reason: 'You’d rather make your own arrangements. The Republic has arranged a little extra supervision.', title: 'Citizen', privilege: 'A warm apartment and a paid day off each week. The Bureau picks both.' },
];

export const HARMONY_QUESTIONS = [
  {
    prompt: 'Your neighbor needs Sunday off to see his daughter play ball. What do you do?',
    options: [
      { label: 'Trade shifts with him over the back fence.', score: 0 },
      { label: 'Help him fill out a family leave slip.', score: 1 },
      { label: 'Ask the captain to move the game to his day off.', score: 2 },
    ],
  },
  {
    prompt: 'You asked for a later bus. The Office of Public Choice cast your vote for Mayor Bell. What do you do?',
    options: [
      { label: 'Thank the clerk for knowing me so well.', score: 2 },
      { label: 'Check the spelling of my name and sign.', score: 1 },
      { label: 'Ask for a pencil.', score: 0 },
    ],
  },
  {
    prompt: 'The Bureau offers you an apartment near work, but your family lives across town. What do you tell the clerk?',
    options: [
      { label: 'Can I see a place halfway between the two?', score: 1 },
      { label: 'No, thanks. I’d rather live closer to my family.', score: 0 },
      { label: 'I’ll take it. Which day should I pack?', score: 2 },
    ],
  },
  {
    prompt: 'The Republic says every bus ran on time this week. Yours was late three mornings. What goes on your survey?',
    options: [
      { label: 'I write down the three dates and arrival times.', score: 0 },
      { label: 'I check “on time.” The driver deserves a good review.', score: 2 },
      { label: 'I ask the transit office to double-check its records.', score: 1 },
    ],
  },
  {
    prompt: 'The block captain offers you a balcony apartment for taking attendance at Sunday roll call. What do you say?',
    options: [
      { label: 'I’ll take the job. Can I start this Sunday?', score: 2 },
      { label: 'I’ll do it if we can take turns.', score: 1 },
      { label: 'No thanks. My neighbors can sleep in.', score: 0 },
    ],
  },
];

export const TESTIMONIALS = [
  { quote: '“My kids used to be asleep by the time I got home from work. Since the Republic moved us closer to my job, I get to read them a bedtime story every night.”', author: 'Elena V. / Service Citizen' },
  { quote: '“I passed the loyalty test, so now I can take Sundays off. My husband still has to work Sundays. He gets another try next year.”', author: 'Marcus T. / Honored Citizen' },
];

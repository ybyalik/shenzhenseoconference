/**
 * The 2025 conference: who spoke and the full schedule, as published by the
 * organizers. Used by /2025, /2025/speakers and /2025/agenda.
 */

export type Speaker2025 = {
  name: string;
  title: string;
  img: string;
  /** Address of their profile page (/speakers/...), for people who also took part in 2026. */
  profile?: string;
  /** Main stage talk. */
  talk?: string;
};

export const MAIN_STAGE_2025: Speaker2025[] = [
  { name: 'Aleyda Solis', title: 'International SEO Consultant, Founder at Orainti', img: '/assets/2025/speakers/aleyda-solis.webp', talk: 'AI First Search: Implications for SEO and How to Move Forward' },
  { name: 'Gary Illyes', title: 'Analyst on the Google Search team', img: '/assets/2025/speakers/gary-illyes.webp', profile: 'gary-illyes', talk: '30 Years of Search and Where It\'s Heading' },
  { name: 'Zac', title: 'Author of best-selling Chinese SEO book', img: '/assets/2025/speakers/zac.webp', talk: 'What Really Can I/SEO Do with AI' },
  { name: 'Kyle Roof', title: 'Co-founder of Internet Marketing Gold, High Voltage SEO & Page Optimizer Pro', img: '/assets/2025/speakers/kyle-roof.webp', talk: 'Helpful Content? Nah, Just Helpful Robots: Current testing and looking at Which LLMs are best for SEO' },
  { name: 'Terry Kyle', title: 'Co-founder of WPX Hosting', img: '/assets/2025/speakers/terry-kyle.webp', talk: 'CASE STUDY: How I Use SEO To Make The Real World A Better Place (For Dogs)' },
  { name: 'Georgia Tan', title: 'Co-Founder & Head of Search, Sw!tch Key Digital', img: '/assets/2025/speakers/georgia-tan.webp', talk: 'SXO: The Algorithm\'s Next Frontier – Driving Conversions Through User-Centric Experiences' },
  { name: 'Marcus Pentzek', title: 'Partner & Director of SEO, Jademond Digital', img: '/assets/2025/speakers/marcus-pentzek.webp', profile: 'marcus-pentzek', talk: 'Baidu vs. Google: Key Differences in SEO for Chinese & Western Markets' },
  { name: 'Charles Floate', title: 'Founder & CMO at Charles Floate Training', img: '/assets/2025/speakers/charles-floate.webp', talk: 'SEO Shortcuts' },
];

export const BREAKOUT_2025: Speaker2025[] = [
  { name: 'Mads Singers', title: 'Team Management Coach', img: '/assets/2025/speakers/mads-singers.webp' },
  { name: 'Mike Dee', title: 'CEO at Playstack, 1.2M+ YouTube subscribers', img: '/assets/2025/speakers/mike-dee.webp' },
  { name: 'Nik Ranger', title: 'Senior Technical SEO Consultant, Dejan Marketing', img: '/assets/2025/speakers/nik-ranger.webp', profile: 'nik-ranger' },
  { name: 'Roger (大罗SEO)', title: 'Co-founder of HashMatrix', img: '/assets/2025/speakers/roger.webp', profile: 'roger-yin' },
  { name: 'Stewart Vickers', title: 'a.k.a. SEO Jesus', img: '/assets/2025/speakers/stewart-vickers.webp' },
  { name: 'Michael Michelini', title: 'Founder of Cross Border Summit, Global From Asia', img: '/assets/2025/speakers/mike-michelini.webp' },
  { name: 'Can Chan', title: 'Co-Founder at Cross Border House & Minnovate AI', img: '/assets/2025/speakers/can-chan.webp' },
  { name: 'Jamie I.F.', title: 'Founder of Endorsely', img: '/assets/2025/speakers/jamie-if.webp', profile: 'jamie-i-f' },
  { name: 'Marc Möller', title: 'Director & Founder, EcomExperts', img: '/assets/2025/speakers/marc-moller.webp', profile: 'marc-moeller' },
  { name: 'Tom Qiao', title: 'Founder of ConvertBetter.co, CRO Consultant and Instructor', img: '/assets/2025/speakers/tom-qiao.webp', profile: 'tom-qiao' },
  { name: 'Mengying (Maya) Xiang', title: 'Partnership Manager at ByteDance', img: '/assets/2025/speakers/mengying-xiang.webp' },
  { name: 'Carl J. Borg', title: 'Founder & Digital PR Strategist, One AS', img: '/assets/2025/speakers/carl-borg.webp' },
  { name: 'Sarah Pokorná', title: 'SEO Manager at Whitepress', img: '/assets/2025/speakers/sarah-pokorna.webp' },
  { name: 'Kenichi Suzuki', title: 'Search Advocate at Faber Company Inc.', img: '/assets/2025/speakers/kenichi-suzuki.webp' },
  { name: 'Lawrence Hitches', title: 'General Manager at StudioHawk', img: '/assets/2025/speakers/lawrence-hitches.webp' },
  { name: 'Cristina Song', title: 'SEO Lead & Co-founder at Xpandir', img: '/assets/2025/speakers/cristina-song.webp', profile: 'cristina-song' },
  { name: 'Greg Heilers', title: 'Co-founder at Jolly SEO', img: '/assets/2025/speakers/greg-heilers.webp' },
  { name: 'Niels Zee', title: 'Co-founder of Traffic Family', img: '/assets/2025/speakers/niels-zee.webp' },
  { name: 'Kevin Meng', title: 'Founder of Next-Level AI Content', img: '/assets/2025/speakers/kevin-meng.webp' },
  { name: 'Greg Gibas', title: 'Founder of Gibas Associates', img: '/assets/2025/speakers/greg-gibas.webp' },
  { name: 'Nitin Manchanda', title: 'Founder & Chief SEO Consultant at Botpresso', img: '/assets/2025/speakers/nitin-manchanda.webp' },
  { name: 'Behdad Jamshidi', title: 'Founder of CJAM Marketing', img: '/assets/2025/speakers/behdad-jamshidi.webp' },
  { name: 'Maurizio Petrone', title: 'Founder of PressHERO', img: '/assets/2025/speakers/maurizio-petrone.webp' },
  { name: 'Anirudh Agarwal', title: 'Founder & CEO at OutreachX', img: '/assets/2025/speakers/anirudh-agarwal.webp' },
  { name: 'Yury Byalik', title: 'YuryByalik.com', img: '/assets/2025/speakers/yury-byalik.webp' },
  { name: 'Mudi Elsaid', title: 'Founder & Strategist at Tasken AI', img: '/assets/2025/speakers/mudi-elsaid.webp' },
  { name: 'Kevin Jeppesen', title: 'Founder of Ascendily', img: '/assets/2025/speakers/kevin-jeppesen.webp' },
  { name: 'Ning Gao', title: 'Co-founder of Linkloud, ex Hillhouse Capital investor', img: '/assets/2025/speakers/ning-gao.webp' },
  { name: 'Nick Hu', title: 'China CEO at Cross Border Digital', img: '/assets/2025/speakers/nick-hu.webp' },
];

/** People who only joined panels. Many of the speakers above did both. */
export const PANEL_2025: Speaker2025[] = [
  { name: 'Ge Fei 哥飞', title: 'Founder of Global AI SaaS & a premium SEO community in China', img: '/assets/2025/speakers/ge-fei.webp' },
  { name: 'Natalia Witczyk', title: 'CEO & International SEO Consultant, Mosquita Digital', img: '/assets/2025/speakers/natalia-witczyk.webp' },
  { name: 'Jake Stainer', title: 'Co-Founder of Skale, Former Head of Growth at Typeform', img: '/assets/2025/speakers/jake-stainer.webp' },
  { name: 'Jessica Xiao', title: 'Marketing Consultant, Former Head of E-commerce Marketing at DJI', img: '/assets/2025/speakers/jessica-xiao.webp' },
  { name: 'Zack Franklin', title: 'Founder of SmartEcomSEO', img: '/assets/2025/speakers/zack-franklin.webp', profile: 'zack-franklin' },
  { name: 'YG Yichen Guo', title: 'CEO at CapGo.AI', img: '/assets/2025/speakers/yichen-guo.webp' },
  { name: 'Elisa Yazidi', title: 'Branding Manager at Yeehai Global', img: '/assets/2025/speakers/elisa-yazidi.webp' },
  { name: 'Tony Yan', title: 'Co-founder of QuickCreator', img: '/assets/2025/speakers/tony-yan.webp' },
  { name: 'Jabez Reuben', title: 'Founder of LinkValidator.io, The Blueprints, Link Building Mastery', img: '/assets/2025/speakers/jabez-reuben.webp', profile: 'jabez-reuben' },
  { name: 'Bill 阿彪', title: 'Founder of HIX AI & Pollo AI', img: '/assets/2025/speakers/bill.webp' },
  { name: 'Sacha Fournier', title: 'Founder of JournoFinder PR media database', img: '/assets/2025/speakers/sacha-fournier.webp', profile: 'sacha-fournier' },
  { name: 'Tiffany Lei', title: 'Founder of Dragon7', img: '/assets/2025/speakers/tiffany-lei.webp' },
  { name: 'Geoffrey Le', title: 'Google Search Central Product Expert', img: '/assets/2025/speakers/geoffrey-le.webp' },
  { name: 'Alex Zhang', title: 'SEO Consultant, Founder of “SEO技术流” (WeChat Official Account)', img: '/assets/2025/speakers/alex-zhang.webp' },
  { name: 'Tom So', title: 'Founder & CEO at MML Digital', img: '/assets/2025/speakers/tom-so.webp', profile: 'tom-so' },
  { name: 'Celina Tao', title: 'SEO Director at Globalso', img: '/assets/2025/speakers/celina-tao.webp' },
  { name: 'Simon 苏嵩', title: 'Experienced Google SEO Advisor', img: '/assets/2025/speakers/simon-su.webp' },
  { name: 'Yansir', title: 'Co-founder of imiker.com', img: '/assets/2025/speakers/yansir.webp' },
  { name: 'Riven Gao', title: 'Head of DTC Brand Technology, eclicktech', img: '/assets/2025/speakers/riven-gao.webp' },
  { name: 'Ranee Zhang', title: 'VP of Growth at Notta', img: '/assets/2025/speakers/ranee-zhang.webp' },
];

/** Not counted in the 57 speakers. */
export const HOSTS_2025: Speaker2025[] = [
  { name: 'JP Zhang', title: 'Founder, Shenzhen SEO Conference', img: '/assets/2025/speakers/jp-zhang.webp', profile: 'jp-john-zhang' },
  { name: 'Span Chen', title: 'Founder & CEO at One Vertical (SaaS SEO Consultancy)', img: '/assets/2025/speakers/span-chen.webp' },
  { name: 'Adam Palmeter', title: 'Conference Emcee & Speaker Coach', img: '/assets/2025/speakers/adam-palmeter.webp' },
  { name: 'Véronique Duong', title: 'Conference Emcee, HIKA\'s Founder', img: '/assets/2025/speakers/veronique-duong.webp' },
  { name: 'Ryan Erwin', title: 'Conference Emcee', img: '/assets/2025/speakers/ryan-erwin.webp' },
  { name: 'Andy Wu', title: 'Conference Emcee, Founder of Wuberlife Brands', img: '/assets/2025/speakers/andywu.webp', profile: 'andy-wu' },
];

/** Name to profile page, for the names in the schedule. */
export const PROFILE_2025 = new Map(
  [...MAIN_STAGE_2025, ...BREAKOUT_2025, ...PANEL_2025, ...HOSTS_2025].flatMap((s) =>
    s.profile ? [[s.name, s.profile] as const] : [],
  ),
);

export type Session2025 = {
  title: string;
  by?: string[];
  panel?: boolean;
  /** Registration and breaks, printed in grey. */
  quiet?: boolean;
};

/** `rooms` is set where sessions ran next to each other. */
export type Day2025 = {
  day: string;
  title: string;
  rows: { time: string; rooms?: boolean; sessions: Session2025[] }[];
};

export const AGENDA_2025: Day2025[] = [
  {
    day: 'Day 1, Thursday, September 18',
    title: 'City tours and workshops',
    rows: [
      {
        time: '9:00 AM–12:00 PM',
        sessions: [
          { title: 'City tours' },
        ],
      },
      {
        time: '10:00 AM–1:00 PM',
        sessions: [
          { title: 'Workshop' },
        ],
      },
      {
        time: '2:00–6:00 PM',
        sessions: [
          { title: 'City tours' },
        ],
      },
      {
        time: '2:30–5:30 PM',
        sessions: [
          { title: 'Workshop' },
        ],
      },
      {
        time: '6:30–10:00 PM',
        sessions: [
          { title: 'City tours' },
        ],
      },
    ],
  },
  {
    day: 'Day 2, Friday, September 19',
    title: 'Breakout sessions and VIP networking',
    rows: [
      {
        time: '9:00 AM–12:00 PM',
        rooms: true,
        sessions: [
          { title: 'City tours' },
          { title: 'Workshop' },
        ],
      },
      {
        time: '12:00–1:00 PM',
        sessions: [
          { title: 'Early Registration', quiet: true },
        ],
      },
      {
        time: '1:00–1:45 PM',
        rooms: true,
        sessions: [
          { title: 'From 0 to 100K Organic Visitors: Scaling SaaS SEO Across Borders', by: ['Roger (大罗SEO)'] },
          { title: 'Why Your VA Fails and How to Hire One Who Doesn’t (15 Years of Outsourcing Secrets)', by: ['Greg Gibas'] },
          { title: 'Dark psychology: psychographic microtargeting techniques fortune 100 companies don\'t want you knowing', by: ['Sarah Pokorná'] },
        ],
      },
      {
        time: '2:00–2:45 PM',
        rooms: true,
        sessions: [
          { title: 'SEO on Autopilot (Live Walkthrough of Complete AI SEO Systems)', by: ['Mudi Elsaid'] },
          { title: 'How Ecommerce Sellers Can Take Advantage of TikTok SEO', by: ['Can Chan'] },
          { title: 'How I Went From -95% SEO Traffic to My Most Profitable Month in Affiliate Marketing', by: ['Niels Zee'] },
        ],
      },
      {
        time: '3:00–3:45 PM',
        rooms: true,
        sessions: [
          { title: 'Crawl, Render, Repeat: Uncovering Hidden Site Issues', by: ['Yury Byalik'] },
          { title: 'Angles Over Accents: The AI Playbook for Winning Global Digital PR', by: ['Anirudh Agarwal'] },
          { title: 'Scaling Profits with CRO: Get 50-100% More Sales & Leads with A/B Testing', by: ['Tom Qiao'] },
        ],
      },
      {
        time: '4:00–4:45 PM',
        rooms: true,
        sessions: [
          { title: 'SEO for B2B Manufacturing: How to Drive Quality Leads?', by: ['Marc Möller', 'Tom So', 'Tiffany Lei', 'Yansir', 'Marcus Pentzek'], panel: true },
          { title: 'Ecommerce & Marketplace SEO: What Works in 2025?', by: ['Kevin Jeppesen', 'Geoffrey Le', 'Riven Gao', 'Andy Wu', 'Zack Franklin'], panel: true },
          { title: 'SaaS SEO - Strategies & Tactics That Deliver Real ROI', by: ['Jake Stainer', 'Roger (大罗SEO)', 'Ge Fei 哥飞', 'Bill 阿彪', 'Ranee Zhang'], panel: true },
        ],
      },
      {
        time: '5:00–9:00 PM',
        sessions: [
          { title: 'VIP & Speaker Networking Event + Dinner', by: ['Adam Palmeter', 'Véronique Duong'] },
        ],
      },
      {
        time: '8:30–10:30 PM',
        sessions: [
          { title: 'City tours' },
        ],
      },
    ],
  },
  {
    day: 'Day 3, Saturday, September 20',
    title: 'Main stage, breakout sessions and opening party',
    rows: [
      {
        time: '8:00–9:00 AM',
        sessions: [
          { title: 'Registration', quiet: true },
        ],
      },
      {
        time: '9:00–9:10 AM',
        sessions: [
          { title: 'Opening Keynote', by: ['JP Zhang'] },
        ],
      },
      {
        time: '9:10–9:40 AM',
        sessions: [
          { title: '30 Years of Search and Where It\'s Heading', by: ['Gary Illyes'] },
        ],
      },
      {
        time: '9:40–10:10 AM',
        sessions: [
          { title: 'AI First Search: Implications for SEO and How to Move Forward', by: ['Aleyda Solis'] },
        ],
      },
      {
        time: '10:10–10:50 AM',
        sessions: [
          { title: 'Same Game, Different Rules: Doing Business in China vs the West', by: ['Can Chan', 'Elisa Yazidi', 'Zack Franklin', 'Michael Michelini', 'Tony Yan'], panel: true },
        ],
      },
      {
        time: '10:50–10:55 AM',
        sessions: [
          { title: 'Sponsor Pitch', by: ['Tony Yan'] },
        ],
      },
      {
        time: '11:10–11:40 AM',
        sessions: [
          { title: 'What Really Can I/SEO Do with AI', by: ['Zac'] },
        ],
      },
      {
        time: '11:40 AM–12:10 PM',
        sessions: [
          { title: 'CASE STUDY: How I Use SEO To Make The Real World A Better Place (For Dogs)', by: ['Terry Kyle'] },
        ],
      },
      {
        time: '12:10–12:50 PM',
        sessions: [
          { title: 'AI Search & Zero-Click SERPs: How Businesses Can Adapt', by: ['Zac', 'Jake Stainer', 'YG Yichen Guo', 'Yury Byalik', 'Nik Ranger'], panel: true },
        ],
      },
      {
        time: '12:50–2:30 PM',
        sessions: [
          { title: 'Lunch Break', quiet: true },
        ],
      },
      {
        time: '2:30–3:15 PM',
        rooms: true,
        sessions: [
          { title: 'Finding Your New International Clients with Google Search', by: ['Gary Illyes'] },
          { title: 'How to Find and Retain Great SEO Talent in Your Team (Strategies That Work in 2025)', by: ['Mads Singers'] },
          { title: 'Unveiling China\'s Search Engine Marketing: Present Landscape, Key Differences, and Future Trends', by: ['Nick Hu'] },
        ],
      },
      {
        time: '3:30–4:15 PM',
        rooms: true,
        sessions: [
          { title: 'A Technical SEO\'s Adaptation for AI Visibility', by: ['Nik Ranger'] },
          { title: 'Score Your Article Content Quality with AI (FULL Breakdown)', by: ['Marc Möller'] },
          { title: 'Mastering Backlinks: The Complete Guide to Securing High-ROI Links', by: ['Maurizio Petrone'] },
        ],
      },
      {
        time: '4:30–5:15 PM',
        rooms: true,
        sessions: [
          { title: 'K-SEO Unlocked: Win Korean Customers Through Search', by: ['Cristina Song'] },
          { title: '10 Lessons Learned from a Decade of Running Global E-Commerce Brands in China', by: ['Michael Michelini'] },
          { title: 'How to build your brand (and powerful backlinks) with "HARO" outreach', by: ['Greg Heilers'] },
        ],
      },
      {
        time: '5:30–6:15 PM',
        rooms: true,
        sessions: [
          { title: 'SEO for LLMs: Practical Tips and Tricks', by: ['Yury Byalik', 'YG Yichen Guo', 'Alex Zhang', 'Celina Tao', 'Ranee Zhang'], panel: true },
          { title: 'Entering China\'s Digital Market: What Western Brands Need to Know', by: ['Greg Heilers', 'Tom So', 'Jessica Xiao', 'Véronique Duong', 'Marcus Pentzek'], panel: true },
          { title: 'Brand Building for SEO: Why It Matters & How to Boost Branded Searches', by: ['Marc Möller', 'Elisa Yazidi', 'Simon 苏嵩', 'Tiffany Lei', 'Sacha Fournier'], panel: true },
        ],
      },
      {
        time: '8:00–11:00 PM',
        sessions: [
          { title: 'Opening Party' },
        ],
      },
    ],
  },
  {
    day: 'Day 4, Sunday, September 21',
    title: 'Breakout sessions, main stage and closing party',
    rows: [
      {
        time: '8:00–9:00 AM',
        sessions: [
          { title: 'Registration', quiet: true },
        ],
      },
      {
        time: '9:00–9:45 AM',
        rooms: true,
        sessions: [
          { title: 'Scaling a Global SEO Agency in the Age of AI Search', by: ['Lawrence Hitches'] },
          { title: 'Programmatic SEO: The Secret Weapon for High-Volume, High-Intent Traffic', by: ['Nitin Manchanda'] },
          { title: '7 Ways to Get Your Ecommerce Brand Recommended by AI in 2025', by: ['Kevin Jeppesen'] },
        ],
      },
      {
        time: '9:55–10:40 AM',
        rooms: true,
        sessions: [
          { title: 'How I Used YouTube to Sell Chinese Products to a Western Market ($20K Goods Sold Per Video)', by: ['Mike Dee'] },
          { title: 'Future-Proof Your Brand: Digital PR Tactics To Win on Google and LLM Search Results', by: ['Carl J. Borg'] },
          { title: 'Navigating Douyin (Chinese TikTok) for E-commerce Business Growth', by: ['Mengying Xiang'] },
        ],
      },
      {
        time: '10:50–11:35 AM',
        rooms: true,
        sessions: [
          { title: 'How Chinese Brands Can Win U.S. Customers with Affiliates, Influencers & Getting Recommended by ChatGPT', by: ['Jamie I.F.'] },
          { title: 'A New Paradigm of Being AI Native', by: ['Ning Gao'] },
          { title: '1,000+ Agencies, 1 Big Lesson: How to Spot the Right Marketing Partner', by: ['Behdad Jamshidi'] },
        ],
      },
      {
        time: '11:45 AM–12:30 PM',
        rooms: true,
        sessions: [
          { title: 'Inside Japan\'s Search Landscape: Market Trends, User Habits, and SEO Best Practices', by: ['Kenichi Suzuki'] },
          { title: 'How simple One Page AI Websites make me thousands every month hands-free', by: ['Stewart Vickers'] },
          { title: 'Building an AI-powered Content Department the Easy Way: Rank 2x Faster', by: ['Kevin Meng'] },
        ],
      },
      {
        time: '12:30–2:00 PM',
        sessions: [
          { title: 'Lunch Break', quiet: true },
        ],
      },
      {
        time: '2:00–2:30 PM',
        sessions: [
          { title: 'Helpful Content? Nah, Just Helpful Robots: Current testing and looking at Which LLMs are best for SEO', by: ['Kyle Roof'] },
        ],
      },
      {
        time: '2:30–3:00 PM',
        sessions: [
          { title: 'SXO: The Algorithm\'s Next Frontier – Driving Conversions Through User-Centric Experiences', by: ['Georgia Tan'] },
        ],
      },
      {
        time: '3:00–3:40 PM',
        sessions: [
          { title: 'Link Building in 2025: Dead, Evolved, or Reinvented?', by: ['Jabez Reuben', 'Maurizio Petrone', 'Greg Heilers', 'Sacha Fournier', 'Charles Floate'], panel: true },
        ],
      },
      {
        time: '3:40–3:45 PM',
        sessions: [
          { title: 'Sponsor Pitch', by: ['Marc Möller'] },
        ],
      },
      {
        time: '4:00–4:30 PM',
        sessions: [
          { title: 'Baidu vs. Google: Key Differences in SEO for Chinese & Western Markets', by: ['Marcus Pentzek'] },
        ],
      },
      {
        time: '4:30–5:00 PM',
        sessions: [
          { title: 'SEO Shortcuts', by: ['Charles Floate'] },
        ],
      },
      {
        time: '5:00–5:40 PM',
        sessions: [
          { title: 'International SEO in 2025: What Still Works and What’s Just Noise?', by: ['Aleyda Solis', 'Marc Möller', 'Natalia Witczyk', 'Kenichi Suzuki', 'Sarah Pokorná'], panel: true },
        ],
      },
      {
        time: '5:40–6:00 PM',
        sessions: [
          { title: 'Closing Remarks', by: ['JP Zhang', 'Span Chen'] },
        ],
      },
      {
        time: '8:00–11:00 PM',
        sessions: [
          { title: 'Closing Party' },
        ],
      },
    ],
  },
];

import type { Quote } from './blocks';

/** Quotes from the 2025 conference. The year is printed next to each name. */
const MIKE_HOME: Quote = {
  name: 'Mike Dee',
  role: 'YouTube creator with over 1 million subscribers',
  year: '2025',
  img: '/figma-assets/Mike-Dee1.jpg',
  text: "The best conference I'd ever attended in terms of clear business ROI…and we should have tapped this market years ago.",
};
const MADS: Quote = {
  name: 'Mads Singers',
  role: 'Management Coach & Business Consultant',
  year: '2025',
  img: '/figma-assets/Mads-Singers1.jpg',
  text: '“Absolutely top-notch.” On the organisation of the 2025 event.',
};
const ZACK: Quote = {
  name: 'Zack Franklin',
  role: 'SEO agency owner, 9 years living in Shenzhen',
  year: '2025',
  img: '/figma-assets/Zack-Franklin1.jpg',
  text: 'There are very few opportunities for Western and Chinese to get together in one room in real life. It’s very unique.',
};
const STEWART: Quote = {
  name: 'Stewart Vickers (SEO Jesus)',
  role: '2025 Speaker',
  year: '2025',
  img: '/assets/stewart-vickers.jpg',
  text: 'I got to tour around a little bit and it kind of reminded me, this is like the US. Super developed. Very quiet, very organized.',
};
const MARC: Quote = {
  name: 'Marc Möller',
  role: 'Founder of Ecomexperts',
  year: '2025',
  img: '/assets/marc-moeller.jpg',
  text: "Sponsoring the Shenzhen SEO Conference delivered real business results. Our SEO agency gained new SEO clients I'm still working with today. The direct access to a highly engaged, decision-ready audience made it one of the best sponsorship opportunities I came across.",
};
const HOMMER: Quote = {
  name: 'Hommer Zhao',
  role: 'CEO at Cloom Tech',
  year: '2025',
  img: '/assets/hommer-zhao.jpg',
  text: '深圳SEO大会是一个非常有价值的平台，让我有机会接触优秀的人、优秀的公司，以及关于 SEO 和 GEO 的新想法 … 我也是 John 的粉丝，也真心希望这个大会能够持续成长、越办越好。',
};

export const QUOTES_2025 = {
  home: [MIKE_HOME, MADS, ZACK],
  sponsors: [MARC, HOMMER],
  all: [MIKE_HOME, MADS, ZACK, STEWART, MARC, HOMMER],
};

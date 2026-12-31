import { PARTY_PASS_LINK, PARTY_PASS_TEXT } from './event-2027';

/**
 * The homepage FAQ. The page and the FAQ data for search engines both read
 * this list, so they always say the same. Write a link as [words](/address).
 */
export const FAQ_2027: { q: string; a: string }[] = [
  {
    q: 'How many people come, and who are they?',
    a: 'About 500 participants in total, including speakers and sponsors. We sell 400 tickets at most. In 2026, 481 participants from 49 countries came, and 51% were Chinese.',
  },
  {
    q: 'Which ticket should I buy?',
    a: 'Standard covers the two main stage days, Days 3 and 4. Deluxe adds Days 1 and 2: city tours or SEO workshops, the Mastermind and Matchmaking. VIP adds Day 5 at MGM Shenzhen, one hotel night there, and airport pick-up and drop-off. Every ticket includes light breakfast, lunch, light dinner and coffee on Days 3 and 4.',
  },
  {
    q: 'How does the hit-your-goal guarantee work?',
    a: "Buy a ticket, tell us your goal by August 20, 2027, and join us in Shenzhen. We confirm your goal in writing, with what we will do to help you reach it. If we don't do what we confirmed, you get a full refund. If we do and you still don't reach your goal, you get half back. The full rules are in our [Terms & Conditions](/terms-conditions).",
  },
  {
    q: 'Can I get a refund, or give my ticket to someone else?',
    a: 'Yes to both, until August 20, 2027. Contact our team and we will arrange the refund or change the name. After that date, tickets are not refundable, except in the cases listed in our [Terms & Conditions](/terms-conditions). A ticket transferred privately is not valid for entry.',
  },
  {
    q: 'What are the rules for team bundles?',
    a: 'Everyone in a bundle registers with the same company email domain. Public addresses like Gmail or Hotmail are not accepted. Bundle tickets cannot be split or resold between companies. Coming with ten or more? [Contact us](/#contact) and we will build a custom package.',
  },
  {
    q: 'What happens after I buy?',
    a: 'You join the 2027 community on WeChat and WhatsApp, and we ask what you want to get out of the conference so we can prepare for it.',
  },
  {
    q: 'Is this for SEO beginners?',
    a: 'Not really. The talks are aimed at intermediate to advanced SEO practitioners. In-house marketing directors and growth managers are welcome too, even if they do not do the SEO work themselves.',
  },
  {
    q: 'Is the content Western SEO or China SEO?',
    a: 'Both. About 90% is Western and international SEO, and 10% covers search and internet platforms inside China.',
  },
  {
    q: 'What language are the sessions in?',
    a: 'Talks and workshops are in English. The SEO Mastermind and SEO Matchmaking also have Mandarin groups. The main stage on September 22 and 23 has simultaneous English to Mandarin interpretation.',
  },
  {
    q: 'Can I bring a guest to the parties?',
    a: PARTY_PASS_LINK ? PARTY_PASS_TEXT : `${PARTY_PASS_TEXT} Party Passes will be on sale soon.`,
  },
  {
    q: 'Do I need a visa, and can you send an invitation letter?',
    a: 'Many passport holders can enter China without a visa, most of them for up to 30 days. Check the [visa guide](/visit-shenzhen#visa) for your country. If you need a business invitation letter, tick the box on the contact form or email us, and we will send a signed one within 3 business days.',
  },
  {
    q: 'It is my first time in China. What should I prepare?',
    a: 'Our [Shenzhen guide](/visit-shenzhen) covers flights, payments, internet access, food and getting around.',
  },
  {
    q: 'Is there a conference hotel rate?',
    a: 'We will share the 2027 hotel rate when it is ready.',
  },
  {
    q: 'Will slides and session recordings be shared?',
    a: 'Available slides will be shared after the event. We do not provide session recordings, and recording by attendees is not allowed.',
  },
  {
    q: 'Is there a dress code?',
    a: 'Smart casual. The opening party is a touch dressier. Bring layers: Shenzhen is warm in September but the venues run cold.',
  },
];

const LINK = /\[([^\]]+)\]\(([^)]+)\)/;

/** Splits an answer into plain text and links, in order. */
export function answerParts(a: string): { text: string; href?: string }[] {
  const bits = a.split(new RegExp(LINK, 'g'));
  const parts: { text: string; href?: string }[] = [];
  for (let i = 0; i < bits.length; i += 3) {
    if (bits[i]) parts.push({ text: bits[i] });
    if (bits[i + 1]) parts.push({ text: bits[i + 1], href: bits[i + 2] });
  }
  return parts;
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://shenzhenseoconference.com/#faq',
  mainEntity: FAQ_2027.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answerParts(a)
        .map((p) => p.text)
        .join(''),
    },
  })),
};

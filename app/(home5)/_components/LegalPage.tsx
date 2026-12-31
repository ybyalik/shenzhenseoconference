import Link from 'next/link';

import { BackToTop, Footer, Nav } from './shared';

/**
 * Page design for /terms-conditions and /privacy-policy. The words come from
 * lib/legal-text.ts, this file only knows the few marks used there.
 */

const TEXT = 'text-[16px] font-medium leading-[180%] text-[#F9F9F9]/80';

/** **bold**, [links](/address) and email addresses inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|[\w.]+@[\w.]+\.com)/);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**')) {
          return (
            <strong key={i} className="font-bold text-white">
              <Inline text={p.slice(2, -2)} />
            </strong>
          );
        }
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Link key={i} href={link[2]} className="text-[#5DAEDB] underline underline-offset-4">
              {link[1]}
            </Link>
          );
        }
        if (/^[\w.]+@[\w.]+\.com$/.test(p)) {
          return (
            <a key={i} href={`mailto:${p}`} className="break-words text-[#5DAEDB] underline underline-offset-4">
              {p}
            </a>
          );
        }
        return p;
      })}
    </>
  );
}

const cells = (row: string) =>
  row
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** A real table on wide screens. On phones each row becomes a small block with the column names in it. */
function LegalTable({ rows }: { rows: string[] }) {
  const [head, , ...body] = rows;
  const heads = cells(head);
  return (
    <table className="block w-full text-left md:table">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          {heads.map((h) => (
            <th key={h} scope="col" className="border-b border-white/25 pb-3 pr-8 text-[16px] font-bold text-white">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {body.map((r) => (
          <tr key={r} className="block border-t border-white/15 py-4 first:border-t-0 md:table-row md:py-0">
            {cells(r).map((c, i) => (
              <td
                key={i}
                className={`block align-top md:table-cell md:w-1/2 md:border-b md:border-white/15 md:py-3.5 md:pr-8 ${TEXT} ${
                  i > 0 ? 'mt-3 md:mt-0' : ''
                }`}
              >
                <span aria-hidden="true" className="block text-[14px] font-bold text-white md:hidden">
                  {heads[i]}
                </span>
                <Inline text={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** One paragraph, list or table. */
function Block({ text }: { text: string }) {
  const lines = text.split('\n');
  if (lines[0].startsWith('|')) return <LegalTable rows={lines} />;
  if (lines[0].startsWith('- ')) {
    return (
      <ul className="flex flex-col gap-3">
        {lines.map((l) => (
          <li key={l} className={`flex items-start gap-3 ${TEXT}`}>
            <span aria-hidden="true" className="mt-[11px] h-[7px] w-[7px] shrink-0 rounded-full bg-[#5DAEDB]" />
            <span className="min-w-0">
              <Inline text={l.slice(2)} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if (/^1\. /.test(lines[0])) {
    return (
      <ol className="flex list-decimal flex-col gap-3 pl-6 marker:font-bold marker:text-[#5DAEDB]">
        {lines.map((l) => (
          <li key={l} className={`pl-1 ${TEXT}`}>
            <Inline text={l.replace(/^\d+\. /, '')} />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <p className={TEXT}>
      <Inline text={text} />
    </p>
  );
}

const ADDRESSES = [
  {
    title: 'Our US Business & Address',
    name: 'Action Digital Publishing LLC',
    address: '2880 W Oakland Park Blvd, Suite 225C, Oakland Park, Florida 33311',
  },
  {
    title: 'Our Chinese Partner Business & Address',
    name: '梦泰吉（武汉市）商务咨询有限责任公司',
    address: '湖北省武汉市东西湖区金银湖街道金山大道特8号高尔夫城市花园8803栋26层03室',
  },
];

export function LegalPage({ text }: { text: string }) {
  const [top, ...sections] = text.trim().split(/\n## /);
  const [title, updated, ...intro] = top.split('\n\n');
  return (
    <main className="min-h-screen bg-[#03060d]">
      <Nav linkBase="/" />

      <section className="bg-[#03060d]">
        <div className="container pb-10 pt-[120px] md:pb-14 md:pt-[160px]">
          <div className="mb-4 text-[12px] font-bold uppercase leading-[150%] tracking-[0.05em] text-[#EB3030] md:text-[14px]">
            Legal
          </div>
          <h1 className="display text-[clamp(36px,6vw,64px)] font-semibold uppercase leading-[110%] !tracking-[-1px] text-white">
            {title.replace(/^# /, '')}
          </h1>
          <p className="mt-5 text-[15px] font-medium text-[#F9F9F9]/60">{updated}</p>
        </div>
      </section>

      <section className="bg-[#03060d]">
        <div className="container pb-20 md:pb-28">
          <div className="flex max-w-[820px] flex-col gap-10 md:gap-12">
            {intro.length > 0 && (
              <div className="flex flex-col gap-4">
                {intro.map((b) => (
                  <Block key={b} text={b} />
                ))}
              </div>
            )}
            {sections.map((s) => {
              const [heading, ...blocks] = s.trim().split('\n\n');
              return (
                <div key={heading} className="flex flex-col gap-4">
                  <h2 className="display text-[22px] font-bold uppercase leading-[130%] !tracking-[0.01em] text-[#F9F9F9] md:text-[26px]">
                    {heading}
                  </h2>
                  {blocks.map((b) => (
                    <Block key={b} text={b} />
                  ))}
                </div>
              );
            })}
            <div className="flex flex-col gap-8 md:flex-row md:gap-12">
              {ADDRESSES.map((a) => (
                <div key={a.name} className="flex flex-col gap-2">
                  <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#118BAC]">{a.title}</div>
                  <p className={TEXT}>
                    {a.name}
                    <br />
                    {a.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}

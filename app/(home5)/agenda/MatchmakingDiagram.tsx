/**
 * How SEO Matchmaking works, drawn in SVG. Each step is its own drawing with
 * normal text around it, so on a phone the steps stack and stay readable.
 */

const TEAL = '#86DFF7';
const RED = '#FF5A52';

function Person({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(0.9)`} fill={color}>
      <circle cy="-30" r="14" />
      <path d="M-25 18c0-20 11-31 25-31s25 11 25 31z" />
    </g>
  );
}

function Label({ x, y, children, size = 17, color = '#fff', bold = false, middle = false }: {
  x: number;
  y: number;
  children: string;
  size?: number;
  color?: string;
  bold?: boolean;
  middle?: boolean;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={bold ? 700 : 500} textAnchor={middle ? 'middle' : 'start'}>
      {children}
    </text>
  );
}

const FRAME = { rx: 12, fill: 'rgba(255,255,255,.07)', strokeWidth: 1.5 } as const;

function FormDrawing() {
  return (
    <>
      <rect x="1" y="1" width="354" height="260" stroke="rgba(255,255,255,.3)" {...FRAME} />
      <Person x={46} y={62} color={TEAL} />
      <Label x={88} y={48} size={19} bold>Your form</Label>
      <Label x={88} y={72} size={15} color="rgba(255,255,255,.65)">Takes a few minutes</Label>
      <Label x={24} y={120} size={15} color={TEAL} bold>I am looking for</Label>
      <rect x="24" y="132" width="308" height="38" rx="8" fill="rgba(255,255,255,.1)" />
      <Label x={38} y={157}>A digital PR partner</Label>
      <Label x={24} y={200} size={15} color={RED} bold>I can offer</Label>
      <rect x="24" y="210" width="308" height="38" rx="8" fill="rgba(255,255,255,.1)" />
      <Label x={38} y={235}>SEO projects for SaaS brands</Label>
    </>
  );
}

function MatchDrawing() {
  return (
    <>
      <rect x="1" y="1" width="354" height="103" stroke={TEAL} {...FRAME} />
      <Person x={44} y={62} color={TEAL} />
      <Label x={88} y={42} size={19} bold>You</Label>
      <Label x={88} y={68} size={15} color={TEAL} bold>Looking for</Label>
      <Label x={88} y={90}>A digital PR partner</Label>
      <path d="M178 104v54" stroke="#fff" strokeWidth="3" strokeDasharray="5 6" />
      <rect x="128" y="114" width="100" height="34" rx="17" fill="#EB3030" />
      <Label x={178} y={137} bold middle>Match</Label>
      <rect x="1" y="158" width="354" height="103" stroke={RED} {...FRAME} />
      <Person x={44} y={220} color={RED} />
      <Label x={88} y={200} size={19} bold>Another attendee</Label>
      <Label x={88} y={226} size={15} color={RED} bold>Can offer</Label>
      <Label x={88} y={248}>Digital PR</Label>
    </>
  );
}

/** Two rounds of short meetings: you sit with one person, then move to the next. */
function MeetDrawing() {
  const tables: { x: number; y: number; left: string; right: string; tag?: string }[] = [
    { x: 32, y: 66, left: TEAL, right: RED, tag: 'Now' },
    { x: 232, y: 66, left: '#5c7f8c', right: '#7d6a78' },
    { x: 32, y: 216, left: '#5c7f8c', right: '#7d6a78' },
    { x: 232, y: 216, left: TEAL, right: '#F5C451', tag: 'Next' },
  ];
  return (
    <>
      <rect x="1" y="1" width="386" height="260" stroke="rgba(255,255,255,.3)" {...FRAME} />
      {tables.map((t) => (
        <g key={`${t.x}-${t.y}`}>
          <Person x={t.x} y={t.y} color={t.left} />
          <Person x={t.x + 124} y={t.y} color={t.right} />
          <rect x={t.x + 28} y={t.y - 6} width="68" height="24" rx="8" fill="#dfeff4" />
          {t.tag && (
            <Label x={t.x + 62} y={t.y + 11} size={13} color="#06222d" bold middle>
              {t.tag}
            </Label>
          )}
        </g>
      ))}
      <g fill="none" stroke={TEAL} strokeWidth="3">
        <path d="M32 100C32 148 148 142 194 152S232 166 232 170" strokeDasharray="6 6" />
        <path d="M223 163l9 10 9-10" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

const STEPS = [
  { title: 'Tell us about you', text: 'What you are looking for, and what you can offer.', width: 356, Drawing: FormDrawing, alt: 'A short form with what you are looking for and what you can offer' },
  { title: 'We match you', text: 'We use the answers to find people who can help each other.', width: 356, Drawing: MatchDrawing, alt: 'You are matched with another attendee who offers what you are looking for' },
  { title: 'Meet one to one', text: 'A short talk, exchange contacts, then move to the next person.', width: 388, Drawing: MeetDrawing, alt: 'Pairs of people at small tables. After a short talk you move to the next person' },
];

export function MatchmakingDiagram() {
  return (
    <ol
      className="mt-7 grid gap-10 rounded-3xl p-6 md:grid-cols-[356fr_356fr_388fr] md:gap-12 md:p-8 lg:gap-[90px] lg:px-10"
      style={{ background: 'linear-gradient(120deg, #0d3442, #071c27)' }}
    >
      {STEPS.map(({ title, text, width, Drawing, alt }, i) => (
        <li key={title} className="relative">
          <h3 className="flex items-center gap-3 text-[18px] lg:text-[22px] font-bold leading-tight text-white">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EB3030] text-[18px]"
            >
              {i + 1}
            </span>
            {title}
          </h3>
          <div className="relative mt-5">
            <svg viewBox={`0 0 ${width} 262`} className="block w-full" fontFamily="inherit" role="img" aria-label={alt}>
              <Drawing />
            </svg>
            {i < STEPS.length - 1 && (
              <svg
                viewBox="0 0 30 22"
                aria-hidden="true"
                className="absolute top-1/2 -right-[38px] hidden w-7 -translate-y-1/2 md:block lg:-right-[60px]"
              >
                <path d="M2 11h26m-9-9l9 9-9 9" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <p className="mt-5 max-w-[320px] text-[16px] lg:text-[17px] leading-[1.45] text-white/80">{text}</p>
        </li>
      ))}
    </ol>
  );
}

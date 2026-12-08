import { useEffect, useState } from 'react';
import { PROFILE, STATS } from '../data/content';

/* ------------------------------ Local time ----------------------------- */

const SUNRISE = 6;
const SUNSET = 18;
const W = 200;
const H = 58;
const HORIZON = 43;

function nicosiaNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: PROFILE.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
  return { hh: get('hour'), mm: get('minute') };
}

// Daylight arc: a sine curve from sunrise to sunset.
function arcPoints(upTo = 1) {
  const pts: string[] = [];
  const steps = 48;
  for (let i = 0; i <= steps * upTo; i++) {
    const t = i / steps;
    const x = t * W;
    const y = HORIZON - Math.sin(t * Math.PI) * (HORIZON - 4);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

function LocalTimeTile() {
  const [now, setNow] = useState(nicosiaNow);

  useEffect(() => {
    const id = window.setInterval(() => setNow(nicosiaNow()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  const hours = Number(now.hh) + Number(now.mm) / 60;
  const day = hours >= SUNRISE && hours < SUNSET;
  const progress = Math.min(1, Math.max(0, (hours - SUNRISE) / (SUNSET - SUNRISE)));

  return (
    <div className="card flex flex-col justify-between gap-6 p-[26px]">
      <div className="flex items-center justify-between text-sm font-medium">
        <span className="text-faint">Local time</span>
        <span className={day ? 'text-forest' : 'text-muted'}>{day ? 'Daylight' : 'Night'}</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="block h-[58px] w-full overflow-visible"
        aria-hidden
      >
        <polyline points={arcPoints()} fill="none" stroke="#E2E1DC" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        {progress > 0 && (
          <polyline
            points={arcPoints(progress)}
            fill="none"
            stroke="#141413"
            strokeWidth={1.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <line x1={0} x2={W} y1={HORIZON} y2={HORIZON} stroke="#E2E1DC" strokeWidth={1.5} strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex items-end justify-between">
        <span className="font-display text-[46px] font-medium leading-none tracking-[-0.04em]">
          {now.hh}
          <span className="blink">:</span>
          {now.mm}
        </span>
        <span className="text-sm font-medium text-faint">Nicosia</span>
      </div>
    </div>
  );
}

/* -------------------------------- Tiles -------------------------------- */

function NumberTile({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="card flex flex-col justify-between gap-10 p-[26px]">
      <p className="label">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-[46px] font-medium leading-none tracking-[-0.04em]">
          {value}
        </span>
        <span className="font-display text-[19px] font-medium tracking-[-0.02em] text-faint">
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function StatTiles() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <LocalTimeTile />
      <NumberTile label="Projects" value={STATS.projects.value} unit={STATS.projects.unit} />
      <div className="flex flex-col justify-between gap-10 rounded-card bg-ink p-[26px]">
        <p className="label">Currently</p>
        <h4 className="text-xl leading-[25px] tracking-[-0.02em] text-white">{STATS.current}</h4>
      </div>
      <NumberTile label="Disciplines" value={STATS.disciplines.value} unit={STATS.disciplines.unit} />
    </div>
  );
}

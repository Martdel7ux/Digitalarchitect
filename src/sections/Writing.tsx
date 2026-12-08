import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Share2, X } from 'lucide-react';
import { THOUGHTS, type Thought } from '../data/content';
import { SectionHeader } from '../components/ui';

/* ----------------------- Story image (canvas) -------------------------- */

const INK = '#141413';
const PAPER = '#EFEEEA';
const MUTED = '#6B6A66';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// A 1080×1920 story graphic in the site's style: paper background, white card.
async function renderStoryImage(card: Thought): Promise<Blob> {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no 2d context');

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  const M = 64;
  const cardX = M;
  const cardY = 160;
  const cardW = W - M * 2;
  const cardH = 1440;
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, cardX, cardY, cardW, cardH, 64);
  ctx.fill();

  // Cover image, clipped to a rounded rect inside the card.
  const img = await loadImage(card.image);
  const pad = 28;
  const imgX = cardX + pad;
  const imgY = cardY + pad;
  const imgW = cardW - pad * 2;
  const imgH = 640;
  ctx.save();
  roundRect(ctx, imgX, imgY, imgW, imgH, 44);
  ctx.clip();
  const ir = img.width / img.height;
  const dr = imgW / imgH;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (ir > dr) {
    sw = img.height * dr;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dr;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, imgX, imgY, imgW, imgH);
  ctx.restore();

  try {
    await document.fonts.ready;
  } catch {
    /* ignore */
  }

  const tx = cardX + 72;
  let y = imgY + imgH + 90;

  ctx.fillStyle = MUTED;
  ctx.font = '500 34px Inter, sans-serif';
  ctx.fillText(`${card.topic}  ·  ${card.date}  ·  ${card.readTime} read`, tx, y);
  y += 90;

  ctx.fillStyle = INK;
  ctx.font = '400 78px "Bricolage Grotesque", sans-serif';
  for (const line of wrapText(ctx, card.title, cardW - 144)) {
    ctx.fillText(line, tx, y);
    y += 88;
  }

  y += 20;
  ctx.fillStyle = MUTED;
  ctx.font = '400 36px Inter, sans-serif';
  for (const line of wrapText(ctx, card.excerpt, cardW - 144).slice(0, 4)) {
    ctx.fillText(line, tx, y);
    y += 52;
  }

  ctx.fillStyle = INK;
  ctx.font = '500 56px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Dela', M + 8, H - 150);
  ctx.fillStyle = MUTED;
  ctx.font = '500 32px Inter, sans-serif';
  ctx.fillText('The Digital Architect', M + 8, H - 100);

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
  );
}

/* ------------------------------ Share modal ---------------------------- */

function ShareModal({ card, onClose }: { card: Thought | null; onClose: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setUrl(null);
    setBlob(null);
    setError(false);
    if (!card) return;
    let active = true;
    let objUrl = '';
    renderStoryImage(card)
      .then((b) => {
        if (!active) return;
        setBlob(b);
        objUrl = URL.createObjectURL(b);
        setUrl(objUrl);
      })
      .catch(() => active && setError(true));
    return () => {
      active = false;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, [card]);

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, onClose]);

  const file = blob && card ? new File([blob], `${card.id}-story.png`, { type: 'image/png' }) : null;
  const canShare = !!(file && navigator.canShare?.({ files: [file] }));

  const share = async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file], title: card?.title });
    } catch {
      /* cancelled */
    }
  };

  const download = () => {
    if (!url || !card) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${card.id}-story.png`;
    a.click();
  };

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Share to your story"
          className="fixed inset-0 z-[130] flex items-center justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="flex w-full max-w-sm flex-col gap-4 rounded-card bg-white p-5"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-xl tracking-[-0.02em]">Share to your story</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full bg-soft transition-colors hover:bg-paper"
              >
                <X size={17} strokeWidth={1.8} />
              </button>
            </div>
            <div className="relative aspect-[9/16] max-h-[56vh] w-full overflow-hidden rounded-[22px] bg-paper">
              {url ? (
                <img src={url} alt="Story preview" className="h-full w-full object-contain" />
              ) : (
                <div className="grid h-full place-items-center text-sm text-muted">
                  {error ? 'Could not generate the image' : 'Generating…'}
                </div>
              )}
            </div>
            {canShare && (
              <button
                type="button"
                onClick={share}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white"
              >
                <Share2 size={17} strokeWidth={1.7} /> Share
              </button>
            )}
            <button
              type="button"
              onClick={download}
              disabled={!url}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-soft text-[15px] font-medium text-ink disabled:opacity-40"
            >
              <Download size={17} strokeWidth={1.7} /> Download image
            </button>
            <p className="text-center text-xs leading-5 text-muted">
              {canShare
                ? 'Pick Instagram or WhatsApp from the share menu to post it to your story or status.'
                : 'Download the image, then add it to your Instagram story or WhatsApp status.'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------- Reader ------------------------------- */

function Reader({
  card,
  onClose,
  onShare,
}: {
  card: Thought | null;
  onClose: () => void;
  onShare: (c: Thought) => void;
}) {
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [card, onClose]);

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={card.title}
          className="fixed inset-0 z-[110] overflow-y-auto bg-ink/70 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            className="mx-auto my-6 w-[calc(100%-32px)] max-w-2xl rounded-card bg-white p-3 sm:my-12"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.44, 0, 0.15, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={card.image}
              alt=""
              className="aspect-[3/2] w-full rounded-[22px] object-cover"
              draggable={false}
            />
            <div className="px-4 pb-8 pt-6 sm:px-9 sm:pb-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{card.topic}</span>
                <span className="text-sm font-medium text-faint">
                  {card.date} · {card.readTime} read
                </span>
              </div>
              <h2 className="mt-5 text-[clamp(1.8rem,4vw,40px)] leading-[1.08] tracking-[-0.035em]">
                {card.title}
              </h2>
              <div className="mt-6 flex flex-col gap-5">
                {card.body.map((para, i) => (
                  <p key={i} className="text-[17px] leading-[28px] text-muted">
                    {para}
                  </p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onShare(card)}
                className="mt-8 inline-flex h-[46px] items-center gap-2 rounded-full bg-soft px-[22px] text-[15px] font-medium transition-colors hover:bg-paper"
              >
                <Share2 size={17} strokeWidth={1.7} /> Share to story
              </button>
            </div>
          </motion.article>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="fixed right-4 top-4 z-[120] grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-lg"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------- Section ------------------------------- */

export default function Writing() {
  const [reading, setReading] = useState<Thought | null>(null);
  const [sharing, setSharing] = useState<Thought | null>(null);
  const closeReader = useCallback(() => setReading(null), []);
  const closeShare = useCallback(() => setSharing(null), []);

  return (
    <section id="writing" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader title="Writing" text="Notes on technology, AI and building things people feel." />

      <div className="grid gap-4 sm:grid-cols-2">
        {THOUGHTS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            data-reveal
            style={{ transitionDelay: `${(i % 2) * 70}ms` }}
            onClick={() => setReading(t)}
            className="card group flex flex-col gap-3 p-3 text-left"
          >
            <div className="aspect-[3/2] w-full overflow-hidden rounded-[22px] bg-soft">
              <img
                src={t.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="chip">{t.topic}</span>
                  <span className="text-sm font-medium text-faint">
                    {t.date} · {t.readTime}
                  </span>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft transition-colors group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight size={18} strokeWidth={1.7} />
                </span>
              </div>
              <h3 className="text-[24px] leading-[29px] tracking-[-0.03em]">{t.title}</h3>
              <p className="text-base leading-6 text-muted">{t.excerpt}</p>
            </div>
          </button>
        ))}
      </div>

      <Reader card={reading} onClose={closeReader} onShare={setSharing} />
      <ShareModal card={sharing} onClose={closeShare} />
    </section>
  );
}

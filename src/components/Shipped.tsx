import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';

/* "2026, Shipped": a Wrapped-style video recap of the year's projects.
   - <ShippedPrompt> invites first-time visitors to watch (once per browser).
   - <ShippedBubble> is the story-style button for rewatching it.
   - openShipped() opens the player from anywhere. */

export const SHIPPED = {
  title: '2026, Shipped',
  video: '/shipped/2026-shipped.mp4',
  poster: '/shipped/2026-shipped-poster.jpg',
  thumb: '/shipped/2026-shipped-thumb.jpg',
  length: '54 sec',
};

const OPEN_EVENT = 'shipped:open';
const SEEN_KEY = 'shipped-2026-seen';

export function openShipped() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* private mode: the prompt may show again, which is fine */
  }
}

function hasSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

/** Full-screen vertical video player. Mount once. */
export function ShippedPlayer() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = () => {
      markSeen();
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={SHIPPED.title}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="relative aspect-[9/16] h-[min(88vh,calc((100vw-2rem)*16/9))] overflow-hidden rounded-[28px] bg-black shadow-2xl"
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: [0.44, 0, 0.15, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={SHIPPED.video}
              poster={SHIPPED.poster}
              autoPlay
              controls
              playsInline
              className="h-full w-full object-cover"
            />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
            >
              <X size={18} strokeWidth={2} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** First-visit invitation card, bottom-left above the dock. */
export function ShippedPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (hasSeen()) return;
    const t = window.setTimeout(() => setShow(true), 2500);
    const hide = () => setShow(false); // opened from elsewhere first
    window.addEventListener(OPEN_EVENT, hide);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, hide);
    };
  }, []);

  const dismiss = () => {
    markSeen();
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label={`Watch ${SHIPPED.title}`}
          className="fixed bottom-24 left-4 right-4 z-[90] mx-auto flex max-w-[380px] gap-4 rounded-[26px] bg-ink p-3 pr-4 text-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)] sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.5, ease: [0.44, 0, 0.15, 1] }}
        >
          <button
            type="button"
            onClick={openShipped}
            aria-label={`Play ${SHIPPED.title}`}
            className="group relative aspect-[9/16] w-[84px] shrink-0 overflow-hidden rounded-[18px]"
          >
            <img src={SHIPPED.thumb} alt="" className="h-full w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-black/20 transition-colors group-hover:bg-black/35">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink">
                <Play size={15} strokeWidth={2.2} className="ml-0.5" fill="currentColor" />
              </span>
            </span>
          </button>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
            <div>
              <p className="text-xs font-medium text-white/50">New · {SHIPPED.length}</p>
              <h2 className="mt-1 text-[22px] leading-[26px] tracking-[-0.03em] text-white">
                {SHIPPED.title}
              </h2>
              <p className="mt-1.5 text-sm leading-5 text-white/60">
                My year in projects, Wrapped-style. Hit play.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openShipped}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-paper"
              >
                <Play size={13} strokeWidth={2.2} fill="currentColor" />
                Watch
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="h-9 rounded-full px-3 text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                Maybe later
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss"
            className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={15} strokeWidth={2} />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/** Story-style bubble for rewatching, sits on the hero portrait. */
export function ShippedBubble({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openShipped}
      aria-label={`Watch ${SHIPPED.title}`}
      className={`group inline-flex items-center gap-2.5 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:bg-white ${className}`}
    >
      <span className="rounded-full bg-[conic-gradient(from_140deg,#FF8AD8,#7B61FF,#C8F560,#FFB13B,#FF8AD8)] p-[2.5px]">
        <span className="block rounded-full bg-white p-[2px]">
          <img
            src={SHIPPED.thumb}
            alt=""
            className="h-9 w-9 rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </span>
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span>{SHIPPED.title}</span>
        <span className="text-xs font-normal text-muted">Watch my year · {SHIPPED.length}</span>
      </span>
    </button>
  );
}

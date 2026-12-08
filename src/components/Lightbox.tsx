import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const slide = {
  enter: (dir: number) => ({ x: dir > 0 ? 320 : -320, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -320 : 320, opacity: 0 }),
};

/** Full-screen image gallery. Pass `images` to open, null to close. */
export default function Lightbox({
  images,
  title,
  start = 0,
  onClose,
}: {
  images: string[] | null;
  title?: string;
  /** Index of the image to show first. */
  start?: number;
  onClose: () => void;
}) {
  const reduced = useReducedMotion() ?? false;
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const count = images?.length ?? 0;
  const multiple = count > 1;

  useEffect(() => setState([start, 0]), [images, start]);

  const paginate = useCallback(
    (d: number) => setState(([i]) => [(i + d + count) % count, d]),
    [count]
  );

  useEffect(() => {
    if (!images) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && multiple) paginate(1);
      else if (e.key === 'ArrowLeft' && multiple) paginate(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [images, multiple, onClose, paginate]);

  return (
    <AnimatePresence>
      {images && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title ? `${title} gallery` : 'Gallery'}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div
            className="relative flex h-[76vh] w-full max-w-5xl items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence custom={dir} initial={false} mode="popLayout">
              <motion.img
                key={index}
                src={images[index]}
                alt={title ? `${title}, image ${index + 1}` : ''}
                draggable={false}
                className="absolute max-h-full max-w-full rounded-[22px] object-contain"
                custom={dir}
                variants={reduced ? undefined : slide}
                initial={reduced ? { opacity: 0 } : 'enter'}
                animate={reduced ? { opacity: 1 } : 'center'}
                exit={reduced ? { opacity: 0 } : 'exit'}
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag={multiple && !reduced ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) paginate(1);
                  else if (info.offset.x > 80) paginate(-1);
                }}
              />
            </AnimatePresence>

            {multiple && (
              <>
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105"
                >
                  <ChevronLeft size={22} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105"
                >
                  <ChevronRight size={22} strokeWidth={1.8} />
                </button>
              </>
            )}
          </div>

          {multiple && (
            <div className="mt-5 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    aria-label={`Go to image ${i + 1}`}
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      i === index ? 'w-6 bg-white' : 'w-2 bg-white/35'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-white/60">
                {index + 1} / {count}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { banners as fallbackBanners } from "@/data/site";
import { listBanners, type BannerDoc } from "@/lib/cms";
import { Reveal } from "./Reveal";

type Item = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  gradient?: string;
  imageUrl?: string;
};

const AUTOPLAY_MS = 6000;

export function BannerCarousel() {
  const [banners, setBanners] = useState<Item[]>(fallbackBanners);
  const [selected, setSelected] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    listBanners()
      .then((rows: BannerDoc[]) => {
        if (rows.length) setBanners(rows);
      })
      .catch(() => {});
  }, []);

  const autoplay = useRef(
    Autoplay({ delay: AUTOPLAY_MS, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, embla] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [autoplay.current]
  );

  const scrollTo = useCallback((i: number) => embla?.scrollTo(i), [embla]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      setSelected(embla.selectedScrollSnap());
      setProgress(0);
      progressRef.current = 0;
      lastTickRef.current = performance.now();
    };
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    onSelect();
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla]);

  // Progress bar driven by rAF, only ticks while not paused & autoplay running
  useEffect(() => {
    const tick = (now: number) => {
      if (!lastTickRef.current) lastTickRef.current = now;
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      if (!pausedRef.current) {
        progressRef.current = Math.min(
          progressRef.current + (delta / AUTOPLAY_MS) * 100,
          100
        );
        setProgress(progressRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") embla?.scrollPrev();
      if (e.key === "ArrowRight") embla?.scrollNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [embla]);

  return (
    <section className="px-6 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <Reveal>
          <div className="flex items-end justify-between mb-6 md:mb-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-navy/40 mb-2">
                Featured · Showcase
              </p>
              <h2 className="font-display text-xl md:text-2xl font-bold text-navy tracking-tight">
                Selected work
              </h2>
            </div>

            {/* Controls — grouped: counter + arrows */}
            <div className="hidden md:flex items-center gap-6">
              <span className="text-xs font-medium tabular-nums text-navy/50 tracking-wider">
                <span className="text-navy font-bold">
                  {String(selected + 1).padStart(2, "0")}
                </span>
                <span className="mx-1.5">/</span>
                {String(banners.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous slide"
                  onClick={() => embla?.scrollPrev()}
                  className="group size-10 grid place-items-center border border-navy/15 rounded-full text-navy hover:bg-navy hover:text-white hover:border-navy transition-colors duration-300"
                >
                  <ArrowLeft
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  />
                </button>
                <button
                  aria-label="Next slide"
                  onClick={() => embla?.scrollNext()}
                  className="group size-10 grid place-items-center border border-navy/15 rounded-full text-navy hover:bg-navy hover:text-white hover:border-navy transition-colors duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Carousel */}
        <div
          className="overflow-hidden -mx-6 px-6 md:mx-0 md:px-0"
          ref={emblaRef}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
            lastTickRef.current = performance.now();
          }}
        >
          <div className="flex gap-4 md:gap-6">
            {banners.map((b, i) => {
              const isActive = selected === i;
              return (
                <div
                  key={b.id}
                  className="relative shrink-0 grow-0 basis-[88%] md:basis-[72%] lg:basis-[62%] aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] overflow-hidden rounded-md cursor-grab active:cursor-grabbing group"
                >
                  {/* Background layer */}
                  <div
                    className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                    style={{
                      background:
                        b.gradient ??
                        "linear-gradient(135deg, #0a1a3a, #2b7fff)",
                      backgroundImage: b.imageUrl
                        ? `url(${b.imageUrl})`
                        : undefined,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  {/* Layered overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />
                  {!b.imageUrl && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.15),transparent_55%)]" />
                  )}

                  {/* Grain/texture hint — optional, subtle */}
                  <div
                    className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    }}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 md:p-10 lg:p-12 flex flex-col justify-between text-white">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex items-center px-2.5 py-1 text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 border border-white/25 rounded-full backdrop-blur-sm bg-white/5">
                        {b.tag}
                      </span>
                      <span className="text-[10px] font-medium tabular-nums tracking-widest text-white/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="max-w-xl">
                      <motion.h3
                        key={`title-${b.id}-${isActive}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.02em] mb-3 md:mb-4"
                      >
                        {b.title}
                      </motion.h3>
                      <motion.p
                        key={`sub-${b.id}-${isActive}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.2,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="text-white/70 text-sm md:text-[15px] leading-relaxed max-w-md mb-5 md:mb-6"
                      >
                        {b.subtitle}
                      </motion.p>

                      <a
                        href="#"
                        className="group/cta inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white border-b border-white/30 pb-1 hover:border-white transition-colors"
                      >
                        View case study
                        <ArrowUpRight
                          size={13}
                          className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress indicators */}
        <div className="mt-6 md:mt-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 flex-1">
            {banners.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => scrollTo(i)}
                className="relative h-[3px] flex-1 max-w-[72px] bg-navy/10 overflow-hidden rounded-full group"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-electric transition-[width] duration-100 ease-linear"
                  style={{
                    width:
                      selected === i
                        ? `${progress}%`
                        : selected > i
                        ? "100%"
                        : "0%",
                  }}
                />
                {selected !== i && (
                  <span className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors" />
                )}
              </button>
            ))}
          </div>

          {/* Mobile counter */}
          <span className="md:hidden text-xs font-medium tabular-nums text-navy/50 tracking-wider">
            <span className="text-navy font-bold">
              {String(selected + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5">/</span>
            {String(banners.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
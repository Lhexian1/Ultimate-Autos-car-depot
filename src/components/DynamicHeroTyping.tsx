import { useEffect, useMemo, useState } from 'react';
import {
  HERO_SLIDES,
  HERO_TYPING_TIMING,
  splitTypedHeadlineWithAccent,
} from '../data/heroSlides';

type TypingPhase =
  | 'typing'
  | 'headline_pause'
  | 'description_reveal'
  | 'reading_pause'
  | 'deleting'
  | 'transition';

export function DynamicHeroTyping() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<TypingPhase>('typing');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }, 5000);
      return () => window.clearTimeout(timer);
    }

    const fullLength = currentSlide.headline.length;
    let timer: number;

    if (phase === 'typing') {
      if (charCount < fullLength) {
        timer = window.setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, HERO_TYPING_TIMING.typingMs);
      } else {
        setPhase('headline_pause');
        return;
      }
    } else if (phase === 'headline_pause') {
      timer = window.setTimeout(() => {
        setPhase('description_reveal');
      }, HERO_TYPING_TIMING.headlinePauseMs);
    } else if (phase === 'description_reveal') {
      timer = window.setTimeout(() => {
        setPhase('reading_pause');
      }, HERO_TYPING_TIMING.descriptionRevealMs);
    } else if (phase === 'reading_pause') {
      timer = window.setTimeout(() => {
        setPhase('deleting');
      }, HERO_TYPING_TIMING.readingPauseMs);
    } else if (phase === 'deleting') {
      if (charCount > 0) {
        timer = window.setTimeout(() => {
          setCharCount((prev) => Math.max(0, prev - 1));
        }, HERO_TYPING_TIMING.deletingMs);
      } else {
        setPhase('transition');
        return;
      }
    } else {
      timer = window.setTimeout(() => {
        setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        setCharCount(0);
        setPhase('typing');
      }, HERO_TYPING_TIMING.transitionMs);
    }

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, currentSlide.headline, charCount, phase]);

  const visibleHeadline = prefersReducedMotion
    ? currentSlide.headline
    : currentSlide.headline.slice(0, charCount);

  const segments = useMemo(
    () =>
      splitTypedHeadlineWithAccent(
        visibleHeadline,
        currentSlide.headline,
        currentSlide.accentWord
      ),
    [visibleHeadline, currentSlide.headline, currentSlide.accentWord]
  );

  const isTyping = !prefersReducedMotion && phase === 'typing';
  const showDescription =
    prefersReducedMotion ||
    phase === 'description_reveal' ||
    phase === 'reading_pause';

  return (
    <div data-hero-slide-index={slideIndex} data-hero-phase={phase}>
      {/* Accessible live headline container with reserved vertical space to prevent layout jumps */}
      <div className="min-h-[152px] sm:min-h-[168px] md:min-h-[196px] flex items-start">
        <h1
          aria-label={currentSlide.headline}
          className="text-[clamp(1.875rem,4.1vw,3.625rem)] font-bold tracking-tight leading-[1.08] text-white uppercase break-words"
        >
          {segments.map((seg, i) => (
            <span key={i} className={seg.accent ? 'text-[#C8A45D]' : undefined}>
              {seg.text}
            </span>
          ))}
          {isTyping && (
            <span
              aria-hidden="true"
              data-testid="hero-typing-cursor"
              className="inline-block w-[2px] h-[0.88em] bg-[#C8A45D] ml-1.5 align-[-0.06em] animate-hero-cursor-blink"
            />
          )}
        </h1>
      </div>

      {/* Synchronized supporting description paired strictly with the active headline */}
      <div className="mt-4 min-h-[84px] sm:min-h-[68px]">
        <p
          aria-live="polite"
          style={{ transitionDuration: `${HERO_TYPING_TIMING.descriptionRevealMs}ms` }}
          className={`text-sm sm:text-base md:text-lg text-[#E5E7EB]/90 leading-relaxed max-w-xl transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showDescription
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1.5 pointer-events-none'
          }`}
        >
          {currentSlide.description}
        </p>
      </div>
    </div>
  );
}

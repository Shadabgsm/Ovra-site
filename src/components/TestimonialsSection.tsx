import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(TESTIMONIALS.length > 1);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);

    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;

    const containerLeft = el.getBoundingClientRect().left;
    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - containerLeft);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, index));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (!targetCard) return;

    el.scrollTo({
      left: targetCard.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  const handleSlide = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      scrollToIndex(activeIndex - 1);
    } else {
      scrollToIndex(activeIndex + 1);
    }
  };

  const formatIndex = (num: number) => String(num + 1).padStart(2, '0');

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF3EB] text-[#141413] py-24 sm:py-32 border-t border-[#DFD3C3]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header Row + Left / Right Slide Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DFD3C3]">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8C7355] mb-3.5">
              CLIENT PERSPECTIVES
            </p>
            <h2
              className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-[#141413]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Couples &amp; Creative Teams.
            </h2>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-6">
            <span className="font-mono-tech text-xs text-[#615A52] shrink-0">
              {formatIndex(activeIndex)} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSlide('prev')}
                disabled={!canScrollLeft}
                aria-label="Previous testimonial"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#141413]/25 text-[#141413] hover:bg-[#141413] hover:text-[#FAF3EB] hover:border-[#141413] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#141413] disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleSlide('next')}
                disabled={!canScrollRight}
                aria-label="Next testimonial"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#141413]/25 text-[#141413] hover:bg-[#141413] hover:text-[#FAF3EB] hover:border-[#141413] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#141413] disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap-Scroll Testimonial Cards */}
        <div
          ref={trackRef}
          onScroll={syncScrollState}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handleSlide('prev');
            if (e.key === 'ArrowRight') handleSlide('next');
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials slider"
          className="relative mt-10 flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C7355]"
        >
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[460px] flex flex-col justify-between p-7 sm:p-9 bg-[#F2E8DC]/75 border border-[#DFD3C3] transition-colors duration-200 hover:border-[#141413]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DFD3C3]/80">
                  <span className="font-mono-tech text-xs text-[#8C7355]">
                    {formatIndex(idx)}
                  </span>
                  <span className="text-xs font-medium text-[#615A52] truncate">
                    {item.projectType}
                  </span>
                </div>

                <blockquote className="mt-6 font-display text-[23px] sm:text-[26px] font-normal leading-[1.34] text-[#141413]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-[#DFD3C3]">
                <p className="text-sm font-semibold text-[#141413]">{item.author}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#615A52]">
                  <span>{item.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.organization}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Interactive Slide Indicator Segments */}
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial slide">
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View testimonial ${idx + 1} from ${item.author}`}
                  onClick={() => scrollToIndex(idx)}
                  className="py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413]"
                >
                  <span
                    className={`block h-[2px] transition-all duration-200 ${isCurrent ? 'w-10 bg-[#141413]' : 'w-5 bg-[#DFD3C3] hover:bg-[#8C7355]'
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* <span className="hidden sm:inline text-xs text-[#615A52]">
            Swipe or use arrows to browse
          </span> */}
        </div>
      </div>
    </section>
  );
}

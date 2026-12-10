import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Film,
  Grid3X3,
  Home,
  Search,
  Star,
  User,
  Wifi,
} from 'lucide-react';
import {
  BRAND_LOGO_SRC,
  PORTFOLIO_ITEMS,
  STUDIO_CONFIG,
  TESTIMONIALS,
  TestimonialItem,
  getInstagramProfileUrl,
} from '../data/studioData';

interface TestimonialBubbleProps {
  item: TestimonialItem;
  side?: 'left' | 'right';
  expanded?: boolean;
  onToggleExpand?: () => void;
  className?: string;
}

function TestimonialBubble({
  item,
  side = 'left',
  expanded = false,
  onToggleExpand,
  className = '',
}: TestimonialBubbleProps) {
  // On large screens: left column cards align rating right (toward phone), right column cards align rating left (toward phone).
  // On mobile: left-floating cards align rating left, right-floating cards align rating right.
  const ratingAlignClass =
    side === 'left'
      ? 'justify-start lg:justify-start'
      : 'justify-end lg:justify-start';

  return (
    <motion.figure
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col w-[88%] sm:w-full max-w-[330px] lg:max-w-[340px] ${className}`}
    >
      {/* Avatar + 5-Star Rating Row */}
      <div className={`w-full flex items-center gap-2 mb-2 px-1 ${ratingAlignClass}`}>
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F2E8DC] border border-[#DFD3C3] text-[#8C7355] shrink-0"
        >
          <User className="w-3.5 h-3.5" />
        </span>

        <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <Star
              key={starIdx}
              className="w-3.5 h-3.5 fill-[#C59B49] text-[#C59B49]"
            />
          ))}
        </div>
      </div>

      {/* Warm Beige Review Bubble (2-line clamped on mobile, click to expand full) */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="w-full text-left rounded-2xl bg-[#F2E8DC] text-[#141413] border border-[#DFD3C3] hover:border-[#C7B8A1] px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_16px_36px_-14px_rgba(20,20,19,0.16)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C7355]"
      >
        <blockquote
          className={`text-[13px] sm:text-[13.5px] leading-[1.55] text-[#141413] ${expanded ? '' : 'line-clamp-2 lg:line-clamp-none'
            }`}
        >
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-medium text-[#615A52]">
          <p className="truncate">
            <span className="text-[#141413] font-semibold">{item.author}</span>
            <span aria-hidden="true"> · </span>
            <span>{item.role}</span>
          </p>
          <span className="lg:hidden text-[10px] text-[#8C7355] shrink-0">
            {expanded ? 'Less' : 'Read more'}
          </span>
        </div>
      </button>
    </motion.figure>
  );
}

function PhoneMockup({
  instagramHref,
  previewTiles,
  className = '',
}: {
  instagramHref: string;
  previewTiles: typeof PORTFOLIO_ITEMS;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`relative z-10 mx-auto aspect-[9/16] shrink-0 ${className}`}
    >
      {/* Outer Phone Frame */}
      <div className="h-full w-full rounded-[2.3rem] bg-[#141413] p-[8px] sm:p-[9px] shadow-[0_28px_60px_-18px_rgba(20,20,19,0.32)] border border-[#272522]">
        {/* Inner 9:16 Screen */}
        <div className="h-full w-full rounded-[1.8rem] bg-[#FAF3EB] text-[#141413] flex flex-col overflow-hidden border border-[#DFD3C3]/40">
          {/* Status Bar & Notch */}
          <div className="px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-semibold text-[#141413] shrink-0">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="w-16 h-3.5 rounded-full bg-[#141413]"
            />
            <span className="inline-flex items-center gap-1">
              <Wifi className="w-3 h-3" />
              <span className="inline-block w-4 h-2 rounded-[2px] border border-[#141413] p-[1px]">
                <span className="block h-full w-3/4 bg-[#141413]" />
              </span>
            </span>
          </div>

          {/* Instagram Handle Bar */}
          <div className="px-4 py-1.5 flex items-center justify-between border-b border-[#DFD3C3] shrink-0">
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#8C7355] transition-colors truncate"
            >
              <span>{STUDIO_CONFIG.instagramUsername}</span>
              <span
                aria-hidden="true"
                className="inline-block w-1.5 h-1.5 rounded-full bg-[#8C7355]"
              />
            </a>
            <span className="text-[10px] font-mono-tech text-[#8C7355]">
              STUDIO
            </span>
          </div>

          {/* Profile Avatar & Stats */}
          <div className="px-4 pt-3 pb-2 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-tr from-[#8C7355] to-[#C7B8A1] shrink-0">
                <div className="w-full h-full rounded-full bg-[#FAF3EB] p-1.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={BRAND_LOGO_SRC}
                    alt={`${STUDIO_CONFIG.brandName} emblem`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="flex-1 grid grid-cols-3 text-center">
                <div>
                  <p className="text-xs font-semibold text-[#141413]">
                    {PORTFOLIO_ITEMS.length}+
                  </p>
                  <p className="text-[9px] text-[#615A52]">reels</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#141413]">4.9★</p>
                  <p className="text-[9px] text-[#615A52]">rating</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#141413]">24h</p>
                  <p className="text-[9px] text-[#615A52]">reply</p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-2.5 text-left">
              <p className="text-[11px] font-semibold text-[#141413]">
                {STUDIO_CONFIG.brandName}
              </p>
              <p className="text-[10px] text-[#8C7355] font-medium">
                Video Editing &amp; Color Grading
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-[#615A52] line-clamp-2">
                {STUDIO_CONFIG.brandTagline}. Worldwide post-production for weddings &amp; brands.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center py-1.5 rounded-md bg-[#141413] text-[#FAF3EB] text-[10px] font-medium hover:bg-[#272522] transition-colors"
              >
                Follow
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center py-1.5 rounded-md bg-[#F2E8DC] text-[#141413] border border-[#DFD3C3] text-[10px] font-medium hover:border-[#8C7355] transition-colors"
              >
                Message
              </a>
            </div>
          </div>

          {/* Profile Content Tabs */}
          <div className="grid grid-cols-3 border-t border-b border-[#DFD3C3] py-1.5 text-[#615A52] shrink-0">
            <span className="flex justify-center text-[#141413]">
              <Grid3X3 className="w-3.5 h-3.5" />
            </span>
            <span className="flex justify-center">
              <Film className="w-3.5 h-3.5" />
            </span>
            <span className="flex justify-center">
              <Bookmark className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* 3x2 Portfolio Preview Grid */}
          <div className="grid grid-cols-3 gap-[2px] flex-1 bg-[#DFD3C3] overflow-hidden">
            {previewTiles.map((tile) => (
              <a
                key={tile.id}
                href="#work"
                aria-label={`View ${tile.title} in portfolio`}
                className="relative block h-full w-full overflow-hidden bg-[#F2E8DC]"
              >
                <img
                  src={tile.thumbnail}
                  alt={tile.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ filter: tile.cssGradeFilter }}
                  className="h-full w-full object-cover"
                />
              </a>
            ))}
          </div>

          {/* Bottom App Bar */}
          <div className="px-5 py-2 border-t border-[#DFD3C3] bg-[#FAF3EB] flex items-center justify-between text-[#615A52] shrink-0">
            <Home className="w-3.5 h-3.5 text-[#141413]" />
            <Search className="w-3.5 h-3.5" />
            <Film className="w-3.5 h-3.5" />
            <User className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const instagramHref = getInstagramProfileUrl();
  const previewTiles = PORTFOLIO_ITEMS.slice(0, 6);

  const pageCount = Math.max(1, Math.ceil(TESTIMONIALS.length / 4));
  const startIndex = page === 0 ? 0 : Math.max(0, TESTIMONIALS.length - 4);
  const visibleItems = TESTIMONIALS.slice(startIndex, startIndex + 4);

  const leftItems = visibleItems.slice(0, 2);
  const rightItems = visibleItems.slice(2, 4);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF3EB] text-[#141413] py-20 sm:py-28 lg:py-32 border-t border-[#DFD3C3] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8C7355] mb-3">
            CLIENT PERSPECTIVES
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#141413]"
            style={{ textWrap: 'balance' }}
          >
            Customer Testimonials
          </h2>
        </div>

        {/* Mobile & Tablet (< lg): Floating Beige Cards Above & Below Unobstructed 9:16 Phone */}
        <div className="lg:hidden flex flex-col items-center">
          <div className="w-full max-w-[540px] flex flex-col gap-3.5 relative z-20 -mb-3 px-0.5">
            {leftItems[0] && (
              <TestimonialBubble
                item={leftItems[0]}
                side="left"
                expanded={expandedId === leftItems[0].id}
                onToggleExpand={() => toggleExpand(leftItems[0].id)}
                className="self-start"
              />
            )}
            {rightItems[0] && (
              <TestimonialBubble
                item={rightItems[0]}
                side="right"
                expanded={expandedId === rightItems[0].id}
                onToggleExpand={() => toggleExpand(rightItems[0].id)}
                className="self-end"
              />
            )}
          </div>

          <PhoneMockup
            instagramHref={instagramHref}
            previewTiles={previewTiles}
            className="w-[250px] sm:w-[285px]"
          />

          <div className="w-full max-w-[540px] flex flex-col gap-3.5 relative z-20 -mt-3 px-0.5">
            {leftItems[1] && (
              <TestimonialBubble
                item={leftItems[1]}
                side="left"
                expanded={expandedId === leftItems[1].id}
                onToggleExpand={() => toggleExpand(leftItems[1].id)}
                className="self-start"
              />
            )}
            {rightItems[1] && (
              <TestimonialBubble
                item={rightItems[1]}
                side="right"
                expanded={expandedId === rightItems[1].id}
                onToggleExpand={() => toggleExpand(rightItems[1].id)}
                className="self-end"
              />
            )}
          </div>
        </div>

        {/* Desktop / Laptop / Large (lg+): Symmetrical 3-Column Stage */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
          {/* Left Column: 2 Staggered Beige Bubbles (Rating Aligned Right Toward Phone) */}
          <div className="flex flex-col items-end justify-center gap-12 -mr-4 xl:-mr-6 z-20 py-4">
            {leftItems[0] && (
              <TestimonialBubble
                item={leftItems[0]}
                side="left"
                className="mr-4 xl:mr-6"
              />
            )}
            {leftItems[1] && (
              <TestimonialBubble item={leftItems[1]} side="left" />
            )}
          </div>

          {/* Centerpiece: 9:16 Mobile Phone Mockup */}
          <PhoneMockup
            instagramHref={instagramHref}
            previewTiles={previewTiles}
            className="w-[290px] xl:w-[310px]"
          />

          {/* Right Column: 2 Staggered Beige Bubbles (Rating Aligned Left Toward Phone) */}
          <div className="flex flex-col items-start justify-center gap-12 -ml-4 xl:-ml-6 z-20 py-4">
            {rightItems[0] && (
              <TestimonialBubble item={rightItems[0]} side="right" />
            )}
            {rightItems[1] && (
              <TestimonialBubble
                item={rightItems[1]}
                side="right"
                className="ml-4 xl:ml-6"
              />
            )}
          </div>
        </div>

        {/* Review Set Switcher (Browse All Testimonials) */}
        {pageCount > 1 && (
          <div className="mt-12 sm:mt-14 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setExpandedId(null);
                setPage((p) => (p - 1 + pageCount) % pageCount);
              }}
              aria-label="Previous testimonials"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#141413]/25 text-[#141413] hover:bg-[#141413] hover:text-[#FAF3EB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <span className="font-mono-tech text-xs text-[#615A52]">
              0{page + 1} / 0{pageCount}
            </span>

            <button
              type="button"
              onClick={() => {
                setExpandedId(null);
                setPage((p) => (p + 1) % pageCount);
              }}
              aria-label="Next testimonials"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#141413]/25 text-[#141413] hover:bg-[#141413] hover:text-[#FAF3EB] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

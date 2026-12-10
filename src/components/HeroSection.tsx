import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_FALLBACK_IMAGE,
  HERO_VIDEO_SRC,
  PortfolioCategory,
} from '../data/studioData';

interface HeroSlide {
  category: PortfolioCategory;
  eyebrow: string;
  title: ReactNode;
  description: string;
  video: string;
  image: string;
  primary: string;
  secondary: string;
}

interface HeroSectionProps {
  onCategorySelect?: (category: PortfolioCategory) => void;
}

const slides: HeroSlide[] = [
  {
    category: 'Weddings',
    eyebrow: 'INDEPENDENT VIDEO EDITING & COLOR GRADING STUDIO',
    title: <>Every Frame.<br />A Story Worth Feeling.</>,
    description:
      'We craft visual stories through thoughtful editing, cinematic color, and creative storytelling.',
    video: HERO_VIDEO_SRC,
    image: HERO_FALLBACK_IMAGE,
    primary: 'Explore Our Work',
    secondary: 'Start a Project',
  },
  {
    category: 'Weddings',
    eyebrow: 'WEDDING FILMS',
    title: <>Timeless Vows.<br />Cinematic Emotion.</>,
    description:
      'Heartfelt ceremony edits, reception highlights, and bespoke wedding films shaped with warmth and intimacy.',
    video: '',
    image: '/assets/frames/frame_golden_vows.jpg',
    primary: 'Explore Wedding Films',
    secondary: 'Start a Project',
  },
  {
    category: 'Commercials',
    eyebrow: 'COMMERCIAL FILMS',
    title: <>Sharp Cuts.<br />Built to Convert.</>,
    description:
      'High-impact commercial edits, brand campaigns, and product films paced with rhythmic precision and cinema-grade polish.',
    video: '',
    image: '/assets/frames/hero_commercial_edit.jpg',
    primary: 'Explore Commercial Work',
    secondary: 'Start a Project',
  },
  {
    category: 'Events',
    eyebrow: 'EVENTS & CELEBRATIONS',
    title: <>Live Energy.<br />Preserved Forever.</>,
    description:
      'High-energy aftermovies, galas, concerts, and corporate highlights cut to the rhythm of the night.',
    video: '',
    image: '/assets/frames/hero_events.jpg',
    primary: 'Explore Event Films',
    secondary: 'Start a Project',
  },
  {
    category: 'Social Content',
    eyebrow: 'SOCIAL MEDIA & REELS',
    title: <>Built for Scroll.<br />Made to Stay.</>,
    description:
      'Scroll-stopping vertical reels, creator edits, and kinetic motion cuts engineered for modern audiences.',
    video: '',
    image: '/assets/frames/hero_social.jpg',
    primary: 'Explore Social Content',
    secondary: 'Start a Project',
  },
];

export function HeroSection({ onCategorySelect }: HeroSectionProps) {
  const [active, setActive] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const current = slides[active];

  const selectSlide = (index: number) => {
    setActive(index);
    setVideoFailed(false);
    onCategorySelect?.(slides[index].category);
  };

  const next = () => {
    selectSlide((active + 1) % slides.length);
  };

  const previous = () => {
    selectSlide((active - 1 + slides.length) % slides.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0D0D0C] text-[#FAF3EB] flex items-center justify-center sm:items-end sm:justify-start"
    >
      {/* Background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {current.video && !videoFailed ? (
            <video
              src={current.video}
              poster={current.image}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <img
              src={current.image}
              alt={`${current.eyebrow} — ovracreatives`}
              className="h-full w-full object-cover object-center"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-[#0D0D0C]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/35 to-[#0D0D0C]/75 sm:via-[#0D0D0C]/25 sm:to-[#0D0D0C]/50" />

      {/* Left / Right Carousel Arrow Buttons: Bottom-Right on Mobile, Right-Center on Desktop */}
      <div className="absolute z-20 bottom-6 right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-10 flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous slide"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0D0D0C]/45 backdrop-blur-sm border border-[#FAF3EB]/35 text-[#FAF3EB] flex items-center justify-center hover:bg-[#FAF3EB] hover:text-[#0D0D0C] transition-colors cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0D0D0C]/45 backdrop-blur-sm border border-[#FAF3EB]/35 text-[#FAF3EB] flex items-center justify-center hover:bg-[#FAF3EB] hover:text-[#0D0D0C] transition-colors cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Content: Centered on Mobile, Bottom-Left Editorial Alignment on Laptop/PC */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-28 pb-24 sm:px-10 sm:pr-40 sm:pt-32 sm:pb-36">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left"
          >
            <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#FAF3EB]/80 mb-4 sm:mb-5">
              {current.eyebrow}
            </p>

            <h1
              className="font-display text-4xl sm:text-7xl lg:text-[84px] font-normal leading-[1.02] sm:leading-[0.98] tracking-[-0.02em]"
              style={{ textWrap: 'balance' }}
            >
              {current.title}
            </h1>

            <p className="mt-4 sm:mt-6 mx-auto sm:mx-0 max-w-lg text-sm sm:text-base leading-relaxed text-[#FAF3EB]/80">
              {current.description}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
              <a
                href="#work"
                onClick={() => onCategorySelect?.(current.category)}
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#0D0D0C] bg-[#FAF3EB] hover:bg-[#EAE0D3] transition-colors min-h-[44px]"
              >
                {current.primary}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 text-xs font-medium tracking-[0.12em] uppercase border border-[#FAF3EB]/50 hover:bg-[#FAF3EB]/10 transition-colors min-h-[44px]"
              >
                {current.secondary}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Slide Indicators */}
      <div className="absolute z-20 bottom-6 left-5 right-28 sm:bottom-8 sm:left-10 sm:right-10 min-h-10 sm:min-h-0 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.eyebrow}
              type="button"
              onClick={() => selectSlide(index)}
              aria-label={`Go to ${slide.eyebrow}`}
              className={`h-[3px] transition-all duration-500 cursor-pointer ${active === index
                  ? 'w-8 sm:w-12 bg-[#FAF3EB]'
                  : 'w-4 sm:w-6 bg-[#FAF3EB]/35 hover:bg-[#FAF3EB]/70'
                }`}
            />
          ))}
          <span className="ml-2 sm:ml-3 text-[11px] sm:text-xs tracking-widest text-[#FAF3EB]/70 whitespace-nowrap">
            0{active + 1} / 0{slides.length}
          </span>
        </div>

        {/* <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-[#FAF3EB]/65">
          {active === 0 ? 'ovracreatives' : current.category}
        </span> */}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Play, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
  getGoogleDriveDirectVideoUrl,
  getGoogleDrivePreviewUrl,
  getInstagramEmbedUrl,
} from '../data/studioData';
import { ResponsiveVideoPlayer } from './ResponsiveVideoPlayer';

interface PortfolioShowcaseProps {
  activeCategory?: PortfolioCategory;
  onCategoryChange?: (category: PortfolioCategory) => void;
  onSelectProject: (item: PortfolioItem) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'Weddings',
  'Commercials',
  'Events',
  // 'Color Grading',
  'Social Content',
];

function getGridPlacement(role: PortfolioItem['layoutRole'], isFiltered: boolean): string {
  if (isFiltered) {
    return 'lg:col-span-6';
  }
  switch (role) {
    case 'feature':
      return 'lg:col-span-7';
    case 'tall':
      return 'lg:col-span-5 lg:mt-16';
    case 'wide':
      return 'lg:col-span-7 lg:col-start-6';
    default:
      return 'lg:col-span-6';
  }
}

function getAspectClass(role: PortfolioItem['layoutRole'], isFiltered: boolean): string {
  if (isFiltered) {
    return 'aspect-[4/5]';
  }
  switch (role) {
    case 'feature':
      return 'aspect-[4/5]';
    case 'tall':
      return 'aspect-[9/14]';
    case 'wide':
      return 'aspect-[4/5]';
    default:
      return 'aspect-[4/5]';
  }
}

function EditorialProjectPiece({
  item,
  isFiltered,
  onInspect,
}: {
  item: PortfolioItem;
  isFiltered: boolean;
  onInspect: (item: PortfolioItem) => void;
}) {
  const [playerActive, setPlayerActive] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);

  const driveDirectVideoUrl = getGoogleDriveDirectVideoUrl(item.videoUrl);
  const drivePreviewUrl = getGoogleDrivePreviewUrl(item.videoUrl);
  const directVideoUrl =
    driveDirectVideoUrl ?? (item.videoUrl && !drivePreviewUrl ? item.videoUrl : null);
  const hasDirectVideo = Boolean(directVideoUrl) && !videoFailed;
  const embedUrl = drivePreviewUrl ?? getInstagramEmbedUrl(item.instagramUrl);
  const canEmbedInline = Boolean(embedUrl) && !embedFailed;
  const canPlayInline = hasDirectVideo || canEmbedInline;
  const aspectClass = getAspectClass(item.layoutRole, isFiltered);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col ${getGridPlacement(item.layoutRole, isFiltered)}`}
    >
      {/* Full-Frame Editorial Media Container */}
      <div
        className={`relative w-full overflow-hidden bg-[#F2E8DC] border border-[#DFD3C3] ${aspectClass}`}
      >
        {playerActive && canPlayInline ? (
          hasDirectVideo && directVideoUrl ? (
            <ResponsiveVideoPlayer
              src={directVideoUrl}
              poster={item.thumbnail}
              title={item.title}
              cssFilter={item.cssGradeFilter}
              objectPosition={item.imagePosition ?? '50% 50%'}
              objectFit="cover"
              onClose={() => setPlayerActive(false)}
              onExpand={() => {
                setPlayerActive(false);
                onInspect(item);
              }}
              onError={() => {
                setVideoFailed(true);
                if (!canEmbedInline) {
                  setPlayerActive(false);
                }
              }}
            />
          ) : embedUrl ? (
            <>
              <button
                type="button"
                onClick={() => setPlayerActive(false)}
                aria-label={`Close ${item.title} player`}
                className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF3EB]/95 text-[#141413] border border-[#DFD3C3] shadow-sm hover:bg-[#141413] hover:text-[#FAF3EB] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <iframe
                src={embedUrl}
                title={`${item.title} — Reel Player`}
                allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                onError={() => {
                  setEmbedFailed(true);
                  setPlayerActive(false);
                }}
                className="h-full w-full border-0 bg-[#0D0D0C]"
              />
            </>
          ) : null
        ) : (
          <button
            type="button"
            onClick={() => {
              if (canPlayInline) {
                setPlayerActive(true);
              } else {
                onInspect(item);
              }
            }}
            aria-label={`Play ${item.title} reel`}
            className="relative block h-full w-full overflow-hidden bg-[#EFE6DA] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
          >
            <img
              src={item.thumbnail}
              alt={`${item.title} — ${item.category}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              style={{
                filter: item.cssGradeFilter,
                objectPosition: item.imagePosition ?? '50% 50%',
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141413]/55 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
            />

            {/* Centered Play Button */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FAF3EB]/95 text-[#141413] shadow-[0_12px_30px_-8px_rgba(20,20,19,0.45)] transition-transform duration-300 group-hover:scale-110"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </span>

            {/* Minimal Bottom Label */}
            <div className="absolute bottom-4 left-5 right-5 flex items-center">
              <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#FAF3EB]/95">
                Watch Reel
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Minimal Editorial Caption */}
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="font-display text-2xl sm:text-[28px] font-normal text-[#141413] leading-tight">
              <button
                type="button"
                onClick={() => onInspect(item)}
                className="text-left hover:opacity-70 transition-opacity cursor-pointer"
              >
                {item.title}
              </button>
            </h3>
            <span className="text-xs font-medium text-[#8C7355]">
              {item.category}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#615A52] max-w-md leading-relaxed">
            {item.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onInspect(item)}
          aria-label={`Open ${item.title} player`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#615A52] hover:text-[#141413] transition-colors shrink-0 py-1 cursor-pointer"
        >
          <span>Full View</span>
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>
    </motion.article>
  );
}

export function PortfolioShowcase({
  activeCategory: controlledCategory,
  onCategoryChange,
  onSelectProject,
}: PortfolioShowcaseProps) {
  const [internalCategory, setInternalCategory] = useState<PortfolioCategory>('Weddings');
  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = (category: PortfolioCategory) => {
    setInternalCategory(category);
    onCategoryChange?.(category);
  };

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="w-full bg-[#FAF3EB] text-[#141413] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Editorial Heading & Minimal Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DFD3C3]">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-[#141413]">
              Our Portfolio
            </h2>
            <p className="mt-3 text-[15px] text-[#615A52]">
              Weddings, commercials, and visual stories shaped through editing and cinema color.
            </p>
          </div>

          {/* <div
            role="tablist"
            aria-label="Filter selected work"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`pb-1.5 text-xs sm:text-[13px] font-medium border-b transition-colors duration-150 whitespace-nowrap cursor-pointer ${isActive
                    ? 'text-[#141413] border-[#141413]'
                    : 'text-[#615A52] border-transparent hover:text-[#141413]'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div> */}
        </div>

        {/* Asymmetric Editorial Grid — Zero Cards, Pure Imagery & Generous Space */}
        {filteredItems.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-10 lg:gap-y-24 items-start">
            {filteredItems.map((item) => (
              <EditorialProjectPiece
                key={item.id}
                item={item}
                isFiltered={activeCategory !== 'All'}
                onInspect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 py-16 border border-[#DFD3C3] bg-[#F2E8DC]/45 text-center px-6">
            <p className="font-display text-2xl text-[#141413]">
              {activeCategory} reel showcase coming soon.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('Weddings')}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#141413] text-[#FAF3EB] hover:bg-[#272522] transition-colors cursor-pointer"
            >
              View Weddings
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

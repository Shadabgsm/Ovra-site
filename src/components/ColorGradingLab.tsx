import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play } from 'lucide-react';
import {
  COLOR_COMPARISON_CONFIG,
  COLOR_SUB_VIDEOS,
  ColorComparisonClip,
} from '../data/studioData';

interface BeforeAfterVideoSliderProps {
  clip: ColorComparisonClip;
  variant?: 'hero' | 'sub';
  externalPlaying?: boolean;
}

function BeforeAfterVideoSlider({
  clip,
  variant = 'sub',
  externalPlaying,
}: BeforeAfterVideoSliderProps) {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [localPlaying, setLocalPlaying] = useState<boolean>(true);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [shouldRotate, setShouldRotate] = useState<boolean>(
    Boolean(clip.needsCounterClockwiseRotation)
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const rawVideoRef = useRef<HTMLVideoElement | null>(null);
  const gradedVideoRef = useRef<HTMLVideoElement | null>(null);
  const isDraggingRef = useRef(false);

  const isPlaying = externalPlaying !== undefined ? externalPlaying : localPlaying;

  // Initialize segment start time and keep BEFORE/AFTER videos synced within segment window
  useEffect(() => {
    const raw = rawVideoRef.current;
    const graded = gradedVideoRef.current;
    if (!raw || !graded) return;

    const start = clip.startTime ?? 0;
    const end = clip.endTime;

    const onMetadataReady = () => {
      if (graded.videoWidth > 0 && graded.videoHeight > 0) {
        setShouldRotate(
          Boolean(clip.needsCounterClockwiseRotation) &&
          graded.videoHeight > graded.videoWidth
        );
      }
      if (start > 0) {
        graded.currentTime = start;
        raw.currentTime = start;
      }
    };

    if (graded.readyState >= 1) {
      onMetadataReady();
    } else {
      graded.addEventListener('loadedmetadata', onMetadataReady, { once: true });
    }

    const syncInterval = window.setInterval(() => {
      if (end !== undefined && graded.currentTime >= end) {
        graded.currentTime = start;
        raw.currentTime = start;
        return;
      }
      if (Math.abs(raw.currentTime - graded.currentTime) > 0.08) {
        raw.currentTime = graded.currentTime;
      }
    }, 250);

    return () => {
      window.clearInterval(syncInterval);
      graded.removeEventListener('loadedmetadata', onMetadataReady);
    };
  }, [clip.startTime, clip.endTime, clip.needsCounterClockwiseRotation]);

  // Respond to external play/pause when controlled from parent
  useEffect(() => {
    if (externalPlaying === undefined) return;
    const raw = rawVideoRef.current;
    const graded = gradedVideoRef.current;
    if (!raw || !graded) return;

    if (externalPlaying) {
      raw.currentTime = graded.currentTime;
      void raw.play().catch(() => { });
      void graded.play().catch(() => { });
    } else {
      raw.pause();
      graded.pause();
    }
  }, [externalPlaying]);

  const toggleLocalPlay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const raw = rawVideoRef.current;
    const graded = gradedVideoRef.current;
    if (!raw || !graded) return;

    if (graded.paused) {
      raw.currentTime = graded.currentTime;
      void raw.play().catch(() => { });
      void graded.play().catch(() => { });
      setLocalPlaying(true);
    } else {
      raw.pause();
      graded.pause();
      setLocalPlaying(false);
    }
  };

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, raw));
    setSplitPercent(Math.round(clamped * 10) / 10);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const videoClassName = shouldRotate
    ? 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] h-[177.7778%] max-w-none object-cover pointer-events-none'
    : 'absolute inset-0 h-full w-full object-cover pointer-events-none';

  const isHero = variant === 'hero';

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="slider"
      tabIndex={0}
      aria-label={`${clip.title} before and after color grading slider`}
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(splitPercent)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSplitPercent((p) => Math.max(5, p - 4));
        if (e.key === 'ArrowRight') setSplitPercent((p) => Math.min(95, p + 4));
      }}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#141413] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#C7B8A1]"
    >
      {!videoFailed ? (
        <>
          {/* AFTER Layer: Final Graded Footage */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <video
              ref={gradedVideoRef}
              src={clip.gradedVideoUrl}
              poster={clip.posterImage}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoFailed(true)}
              style={{ filter: clip.gradedCssFilter }}
              className={videoClassName}
            />
          </div>

          {/* BEFORE Layer: Original / Raw Footage Clipped to Left Side */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <video
              ref={rawVideoRef}
              src={clip.rawVideoUrl}
              poster={clip.posterImage}
              autoPlay
              muted
              loop
              playsInline
              style={{ filter: clip.rawCssFilter }}
              className={videoClassName}
            />
          </div>
        </>
      ) : (
        <>
          <img
            src={clip.posterImage}
            alt={`${clip.title} after color grading`}
            referrerPolicy="no-referrer"
            style={{ filter: clip.gradedCssFilter }}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          />
          <img
            src={clip.posterImage}
            alt={`${clip.title} before color grading`}
            referrerPolicy="no-referrer"
            style={{
              filter: clip.rawCssFilter,
              clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
            }}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          />
        </>
      )}

      {/* Clear BEFORE / AFTER Labels */}
      <span
        className={`pointer-events-none absolute ${isHero ? 'top-5 left-5 px-3 py-1 text-[11px]' : 'top-3.5 left-3.5 px-2.5 py-1 text-[10px]'
          } font-mono-tech tracking-[0.18em] bg-[#0D0D0C]/75 text-[#FAF3EB]/85`}
      >
        BEFORE
      </span>
      <span
        className={`pointer-events-none absolute ${isHero ? 'top-5 right-5 px-3 py-1 text-[11px]' : 'top-3.5 right-3.5 px-2.5 py-1 text-[10px]'
          } font-mono-tech tracking-[0.18em] bg-[#0D0D0C]/75 text-[#FAF3EB]`}
      >
        AFTER
      </span>

      {/* Optional compact play/pause control for sub-video cards */}
      {!isHero && !videoFailed && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={toggleLocalPlay}
          aria-label={isPlaying ? `Pause ${clip.title}` : `Play ${clip.title}`}
          className="absolute bottom-3.5 right-3.5 z-10 inline-flex items-center justify-center w-9 h-9 bg-[#0D0D0C]/75 text-[#FAF3EB] border border-[#FAF3EB]/20 hover:border-[#FAF3EB]/70 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
      )}

      {/* Vertical Divider Line & Minimal Drag Handle */}
      <div
        aria-hidden="true"
        style={{ left: `${splitPercent}%` }}
        className="pointer-events-none absolute inset-y-0 -translate-x-1/2 flex items-center justify-center"
      >
        <div className="h-full w-px bg-[#FAF3EB]/90" />
        <div
          className={`absolute flex items-center justify-center rounded-full bg-[#FAF3EB] text-[#0D0D0C] ${isHero ? 'w-11 h-11' : 'w-9 h-9'
            }`}
        >
          <MoveHorizontal className={isHero ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
        </div>
      </div>
    </div>
  );
}

export function ColorGradingLab() {
  const [heroPlaying, setHeroPlaying] = useState<boolean>(true);

  return (
    <section
      id="color-grading"
      className="w-full bg-[#0D0D0C] text-[#FAF3EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Heading & Playback Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div className="max-w-2xl">
            <h2
              className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-[#FAF3EB]"
              style={{ textWrap: 'balance' }}
            >
              From Raw Footage to Finished Cinema.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#9E978E]">
              Color is more than a look. It&apos;s how a story makes you feel.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHeroPlaying((prev) => !prev)}
            aria-label={heroPlaying ? 'Pause comparison footage' : 'Play comparison footage'}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#FAF3EB] border border-[#272522] hover:border-[#FAF3EB]/60 transition-colors self-start md:self-end cursor-pointer min-h-[40px]"
          >
            {heroPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{heroPlaying ? 'Pause Clip' : 'Play Clip'}</span>
          </button>
        </div>

        {/* Main Full-Width Interactive Drag Comparison Stage */}
        <BeforeAfterVideoSlider
          clip={COLOR_COMPARISON_CONFIG}
          variant="hero"
          externalPlaying={heroPlaying}
        />

        {/* 4 Sub-Video Interactive Before / After Grading Studies */}
        {/* <div className="mt-14 pt-12 border-t border-[#272522]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#FAF3EB]">
              Look Studies
            </h3>
            <p className="text-xs sm:text-sm text-[#9E978E]">
              Drag across each scene to compare flat camera log against the finished grade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {COLOR_SUB_VIDEOS.map((clip) => (
              <article key={clip.id} className="flex flex-col">
                <BeforeAfterVideoSlider clip={clip} variant="sub" />

                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#272522] pb-4">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="font-mono-tech text-xs text-[#8C7355]">
                        {clip.index}
                      </span>
                      <h4 className="font-display text-2xl font-normal text-[#FAF3EB]">
                        {clip.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-xs text-[#9E978E]">
                      {clip.lookName} · {clip.pipeline}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}

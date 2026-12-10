import { useEffect, useRef, useState } from 'react';
import { Loader2, Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

interface ResponsiveVideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  cssFilter?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  startTime?: number;
  onError?: () => void;
  onClose?: () => void;
  onExpand?: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Mobile-friendly video player with custom Play/Pause overlay and media controls.
 */
export function ResponsiveVideoPlayer({
  src,
  poster,
  title,
  cssFilter,
  objectPosition = '50% 50%',
  objectFit = 'cover',
  startTime = 0,
  onError,
  onClose,
  onExpand,
}: ResponsiveVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(true);
  const [showControls, setShowControls] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const scheduleHide = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    setShowControls(true);
    hideTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (video && !video.paused) {
        setShowControls(false);
      }
    }, 2800);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const attemptPlay = async () => {
      try {
        await video.play();
        if (!cancelled) {
          setIsPlaying(true);
          scheduleHide();
        }
      } catch {
        // Browsers block unmuted autoplay on some devices; fall back to muted autoplay
        video.muted = true;
        if (!cancelled) setIsMuted(true);
        try {
          await video.play();
          if (!cancelled) {
            setIsPlaying(true);
            scheduleHide();
          }
        } catch {
          if (!cancelled) {
            setIsPlaying(false);
            setShowControls(true);
          }
        }
      }
    };

    const handleLoaded = () => {
      if (startTime > 0 && video.duration > startTime) {
        video.currentTime = startTime;
      }
      setDuration(Number.isFinite(video.duration) ? video.duration : 0);
      setIsBuffering(false);
      void attemptPlay();
    };

    if (video.readyState >= 1) {
      handleLoaded();
    } else {
      video.addEventListener('loadedmetadata', handleLoaded, { once: true });
    }

    return () => {
      cancelled = true;
      video.removeEventListener('loadedmetadata', handleLoaded);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [src, startTime]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
      scheduleHide();
    } else {
      video.pause();
      setIsPlaying(false);
      setShowControls(true);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    scheduleHide();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextTime = Number(e.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    scheduleHide();
  };

  const handleFullscreen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onExpand) {
      onExpand();
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else if (video.requestFullscreen) {
      void video.requestFullscreen().catch(() => {});
    }
  };

  const overlayVisible = showControls || !isPlaying;

  return (
    <div
      onClick={togglePlay}
      onMouseMove={scheduleHide}
      onTouchStart={scheduleHide}
      className="relative h-full w-full bg-[#0D0D0C] select-none overflow-hidden cursor-pointer"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          setIsPlaying(false);
          setShowControls(true);
        }}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => setIsBuffering(false)}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (video) setCurrentTime(video.currentTime);
        }}
        onDurationChange={() => {
          const video = videoRef.current;
          if (video && Number.isFinite(video.duration)) setDuration(video.duration);
        }}
        onError={onError}
        style={{
          filter: cssFilter,
          objectPosition,
        }}
        className={`h-full w-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />

      {/* Top-Right Close Button */}
      {onClose && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={`Close ${title} player`}
          className="absolute top-3 right-3 z-30 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0D0D0C]/70 backdrop-blur-sm text-[#FAF3EB] border border-[#FAF3EB]/25 hover:bg-[#FAF3EB] hover:text-[#141413] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* Center Play / Pause / Buffering Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200 ${
          isBuffering || overlayVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {isBuffering ? (
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0D0D0C]/70 backdrop-blur-sm border border-[#FAF3EB]/30 text-[#FAF3EB]">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="pointer-events-auto inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0D0D0C]/70 backdrop-blur-sm border border-[#FAF3EB]/35 text-[#FAF3EB] shadow-lg hover:bg-[#FAF3EB] hover:text-[#141413] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>
        )}
      </div>

      {/* Bottom Media Control Bar (Mobile-Sized & Touch-Friendly) */}
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className={`absolute inset-x-0 bottom-0 z-20 px-2.5 pb-2.5 pt-8 sm:px-4 sm:pb-3.5 bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/55 to-transparent transition-opacity duration-200 ${
          overlayVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#FAF3EB] hover:bg-[#FAF3EB]/15 transition-colors shrink-0 cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <span className="text-[10px] sm:text-[11px] font-mono-tech tabular-nums text-[#FAF3EB]/90 shrink-0">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label={`Seek ${title}`}
            className="flex-1 min-w-0 h-1.5 accent-[#FAF3EB] bg-[#FAF3EB]/30 rounded-full cursor-pointer"
          />

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#FAF3EB] hover:bg-[#FAF3EB]/15 transition-colors shrink-0 cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label={onExpand ? `Full view ${title}` : `Toggle fullscreen ${title}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#FAF3EB] hover:bg-[#FAF3EB]/15 transition-colors shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ExternalLink, Instagram, MessageCircle, X } from 'lucide-react';
import {
  HERO_VIDEO_SRC,
  PortfolioItem,
  buildWhatsAppUrl,
  getGoogleDrivePreviewUrl,
  getInstagramEmbedUrl,
  getInstagramProfileUrl,
} from '../data/studioData';

interface ProjectLightboxProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !project) return;
    const handleLoaded = () => {
      if (!project.videoUrl) {
        video.currentTime = project.videoPreviewStart;
      }
      void video.play().catch(() => {});
    };
    video.addEventListener('loadedmetadata', handleLoaded);
    if (video.readyState >= 1) handleLoaded();
    return () => video.removeEventListener('loadedmetadata', handleLoaded);
  }, [project]);

  if (!project) return null;

  const drivePreviewUrl = getGoogleDrivePreviewUrl(project.videoUrl);
  const directVideoSrc = project.videoUrl && !drivePreviewUrl ? project.videoUrl : null;
  const instagramEmbedUrl = getInstagramEmbedUrl(project.instagramUrl);
  const embedUrl = drivePreviewUrl ?? instagramEmbedUrl;
  const instagramLink = instagramEmbedUrl ? project.instagramUrl : getInstagramProfileUrl();
  const whatsappHref = buildWhatsAppUrl(
    `Hi! I viewed "${project.title}" (${project.category}) and would love to discuss a similar project.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0C]/95 p-4 sm:p-8 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#141413] text-[#FAF3EB] border border-[#272522] my-auto">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#272522]">
          <span className="text-xs font-medium text-[#9E978E]">
            {project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close film viewer"
            className="inline-flex items-center justify-center w-9 h-9 text-[#FAF3EB] hover:opacity-70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full bg-black flex items-center justify-center">
          {directVideoSrc ? (
            <div className="w-full max-w-[440px] h-[75vh] bg-black">
              <video
                ref={videoRef}
                src={directVideoSrc}
                poster={project.thumbnail}
                controls
                autoPlay
                loop
                playsInline
                style={{ filter: project.cssGradeFilter }}
                className="h-full w-full object-contain"
              />
            </div>
          ) : embedUrl ? (
            <div className="w-full max-w-[440px] h-[75vh] py-2">
              <iframe
                src={embedUrl}
                title={`${project.title} — Reel Player`}
                allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="w-full aspect-video">
              <video
                ref={videoRef}
                src={HERO_VIDEO_SRC}
                poster={project.thumbnail}
                controls
                loop
                playsInline
                style={{ filter: project.cssGradeFilter }}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 id="lightbox-title" className="font-display text-3xl font-normal">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#9E978E] max-w-xl">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-wider uppercase text-[#0D0D0C] bg-[#FAF3EB] hover:bg-[#EAE0D3]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-wider uppercase text-[#FAF3EB] border border-[#FAF3EB]/30 hover:border-[#FAF3EB]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import colorGradingData from './colorgrading.json';
import portfolioData from './portfoliodata.json';
import testimonialsData from './testimonials.json';

export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Commercials'
  | 'Events'
  | 'Color Grading'
  | 'Social Content';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  instagramUrl: string;
  videoUrl?: string;
  thumbnail: string;
  imagePosition?: string;
  videoPreviewStart: number;
  cssGradeFilter: string;
  layoutRole: 'feature' | 'tall' | 'standard' | 'wide';
}

export interface EditorialService {
  number: string;
  title: string;
  description: string;
  previewImage: string;
  previewFilter: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ColorComparisonClip {
  id: string;
  index: string;
  title: string;
  lookName: string;
  pipeline: string;
  rawVideoUrl: string;
  gradedVideoUrl: string;
  posterImage: string;
  needsCounterClockwiseRotation: boolean;
  startTime?: number;
  endTime?: number;
  rawCssFilter: string;
  gradedCssFilter: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectType: string;
}

export const HERO_VIDEO_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-11-16_at_6.45.22_PM_bb682f9e.mp4';
export const HERO_FALLBACK_IMAGE = '/assets/frames/frame_grand_hall.jpg';
export const BRAND_LOGO_SRC = '/assets/ovra-wordmark-dark.png';
export const BRAND_LOGO_LIGHT_SRC = '/assets/ovra-wordmark-light.png';
export const BRAND_FULL_EMBLEM_SRC = '/assets/ovra-full-dark.png';

/**
 * Studio configuration — replace placeholders with live studio contacts.
 */
export const STUDIO_CONFIG = {
  brandName: 'ovracreatives',
  brandTagline: 'Owning Visions. Raising Artistry',
  whatsappPhone: '919360878090',
  instagramUsername: 'faizan_saqinsta',
  email: 'ovracreatives@gmail.com',
  location: 'Pernambut, Worldwide',
  inquiryEndpoint: '/api/inquiry',
  formnxUrl: 'https://fill.formnx.com/f/ovra-site-16sb21',
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi! I'm interested in your video editing and color grading services. I'd love to discuss a project.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const digits = STUDIO_CONFIG.whatsappPhone.replace(/[^\d]/g, '');
  if (digits.length >= 7) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
}

export function getInstagramProfileUrl(): string {
  const handle = STUDIO_CONFIG.instagramUsername;
  if (!handle || handle === 'YOUR_INSTAGRAM_USERNAME') {
    return 'https://www.instagram.com/YOUR_INSTAGRAM_USERNAME/';
  }
  return `https://www.instagram.com/${handle.replace(/^@/, '')}/`;
}

/**
 * Parses official Instagram Reel/Post URL into clean embeddable iframe URL.
 */
export function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match?.[1]) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

/**
 * Extracts the Google Drive file ID from a share/view/open/download URL.
 */
export function extractGoogleDriveFileId(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!/drive(?:\.usercontent)?\.google\.com/i.test(trimmed)) return null;

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (fileMatch?.[1]) return fileMatch[1];

  const queryMatch = trimmed.match(/[?&]id=([A-Za-z0-9_-]+)/i);
  if (queryMatch?.[1]) return queryMatch[1];

  return null;
}

/**
 * Converts a Google Drive share link into a direct byte-range streamable MP4 URL.
 */
export function getGoogleDriveDirectVideoUrl(url?: string): string | null {
  const fileId = extractGoogleDriveFileId(url);
  if (!fileId) return null;
  return `https://drive.usercontent.google.com/download?id=${fileId}&export=download`;
}

/**
 * Converts a Google Drive share/view/open link into an embeddable preview URL.
 */
export function getGoogleDrivePreviewUrl(url?: string): string | null {
  const fileId = extractGoogleDriveFileId(url);
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

/**
 * Editable JSON-backed studio collections:
 * - src/data/portfoliodata.json
 * - src/data/colorgrading.json
 * - src/data/testimonials.json
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = portfolioData as PortfolioItem[];

export const COLOR_COMPARISON_CONFIG: ColorComparisonClip =
  colorGradingData.mainClip as ColorComparisonClip;

export const COLOR_SUB_VIDEOS: ColorComparisonClip[] =
  colorGradingData.subVideos as ColorComparisonClip[];

export const TESTIMONIALS: TestimonialItem[] = testimonialsData as TestimonialItem[];

export const EDITORIAL_SERVICES: EditorialService[] = [
  {
    number: '01',
    title: 'Wedding Films',
    description:
      'Emotional storytelling, cinematic highlights, wedding films, and memorable moments.',
    previewImage: '/assets/frames/frame_crimson_bridal.jpg',
    previewFilter: 'contrast(1.08) saturate(1.1) sepia(0.06)',
  },
  {
    number: '02',
    title: 'Commercial Films',
    description:
      'Brand advertisements, product films, promotional content, and creative campaigns.',
    previewImage: '/assets/frames/frame_blacktie_editorial.jpg',
    previewFilter: 'contrast(1.14) saturate(0.94)',
  },
  {
    number: '03',
    title: 'Events & Celebrations',
    description:
      'Event highlights, corporate films, birthdays, concerts, and celebrations.',
    previewImage: '/assets/frames/frame_grand_hall.jpg',
    previewFilter: 'contrast(1.1) saturate(1.05)',
  },
  {
    number: '04',
    title: 'Color Grading & Post Production',
    description:
      'Professional color correction, cinematic grading, skin tone refinement, and visual finishing.',
    previewImage: '/assets/frames/frame_silk_heritage.jpg',
    previewFilter: 'contrast(1.1) saturate(1.16) sepia(0.1)',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the vision, footage, and creative direction.',
  },
  {
    number: '02',
    title: 'Edit',
    description: 'Shape the footage into a compelling story.',
  },
  {
    number: '03',
    title: 'Refine',
    description: 'Perfect the colors, sound, and final details.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Export and deliver the finished project.',
  },
];

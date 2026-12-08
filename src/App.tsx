/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ColorGradingLab } from './components/ColorGradingLab';
import { CtaAndContact } from './components/CtaAndContact';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { ProcessAndAbout } from './components/ProcessAndAbout';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  BRAND_LOGO_LIGHT_SRC,
  DEFAULT_WHATSAPP_MESSAGE,
  PortfolioCategory,
  PortfolioItem,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  getInstagramProfileUrl,
} from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Weddings');

  const footerWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const footerInstagramHref = getInstagramProfileUrl();

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0D0C] text-[#FAF3EB] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection onCategorySelect={setActiveCategory} />

        <PortfolioShowcase
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        <ServicesSection />

        <ColorGradingLab />

        <ProcessAndAbout />

        <CtaAndContact />

        <TestimonialsSection />
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="w-full bg-[#0D0D0C] text-[#FAF3EB]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src={BRAND_LOGO_LIGHT_SRC}
              alt={`${STUDIO_CONFIG.brandName} logo`}
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain shrink-0"
            />
            <span className="text-xs text-[#9E978E]">
              {STUDIO_CONFIG.brandTagline}
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-7 text-xs font-medium text-[#9E978E]"
          >
            <a href="#work" className="hover:text-[#FAF3EB] transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-[#FAF3EB] transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-[#FAF3EB] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[#FAF3EB] transition-colors">
              Contact
            </a>
            <a
              href={footerInstagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF3EB] transition-colors"
            >
              Instagram
            </a>
            <a
              href={footerWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF3EB] transition-colors"
            >
              WhatsApp
            </a>
          </nav>

          <p className="text-xs text-[#615A52]">
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}
          </p>
        </div>
      </footer>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

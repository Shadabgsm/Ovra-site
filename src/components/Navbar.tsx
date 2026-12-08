import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_LIGHT_SRC, BRAND_LOGO_SRC, STUDIO_CONFIG } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidBar = isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        solidBar
          ? 'bg-[#FAF3EB]/96 backdrop-blur-sm border-b border-[#DFD3C3] text-[#141413]'
          : 'bg-transparent border-b border-transparent text-[#FAF3EB]'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-10 h-16">
        {/* Left: True Transparent OVRA Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label={`${STUDIO_CONFIG.brandName} Home`}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C7355]"
        >
          <img
            src={solidBar ? BRAND_LOGO_SRC : BRAND_LOGO_LIGHT_SRC}
            alt={`${STUDIO_CONFIG.brandName} logo`}
            referrerPolicy="no-referrer"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-10 text-[13px] font-medium tracking-wide"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 ${
                solidBar
                  ? 'text-[#615A52] hover:text-[#141413] hover:border-[#141413]'
                  : 'text-[#FAF3EB]/80 hover:text-[#FAF3EB] hover:border-[#FAF3EB]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Small Contact CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] ${
              solidBar
                ? 'border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF3EB]'
                : 'border-[#FAF3EB]/55 text-[#FAF3EB] hover:bg-[#FAF3EB] hover:text-[#141413]'
            }`}
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFD3C3] bg-[#FAF3EB] text-[#141413] px-5 py-6">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium border-b border-[#DFD3C3]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 inline-flex items-center justify-center w-full py-3 text-xs font-medium tracking-wide bg-[#141413] text-[#FAF3EB] min-h-[44px]"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
}

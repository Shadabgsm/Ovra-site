import { useState } from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_SERVICES } from '../data/studioData';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = EDITORIAL_SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="w-full bg-[#FAF3EB] text-[#141413] py-24 sm:py-32 border-t border-[#DFD3C3]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Editorial Section Heading */}
        <div className="max-w-xl pb-14">
          <h2 className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-[#141413]">
            What We Do
          </h2>
          <p className="mt-3 text-[15px] text-[#615A52]">
            From the first cut to the final grade, every detail matters.
          </p>
        </div>

        {/* Asymmetric Split: Hover-Revealed Preview Frame + Numbered Editorial List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Desktop Hover Preview Stage */}
          <div className="hidden lg:block lg:col-span-5 sticky top-24">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141413]">
              <img
                key={activeService.number}
                src={activeService.previewImage}
                alt={activeService.title}
                referrerPolicy="no-referrer"
                style={{ filter: activeService.previewFilter }}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D0C]/55 via-transparent to-transparent"
              />
              <span className="absolute bottom-5 left-5 font-mono-tech text-xs text-[#FAF3EB]/85">
                {activeService.number} — {activeService.title}
              </span>
            </div>
          </div>

          {/* Minimal Numbered Editorial Rows (Zero Cards) */}
          <div className="lg:col-span-7 border-t border-[#DFD3C3]">
            {EDITORIAL_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="border-b border-[#DFD3C3]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full py-8 sm:py-10 text-left flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    <span
                      className={`font-mono-tech text-xs tracking-wider shrink-0 transition-colors ${
                        isActive ? 'text-[#8C7355]' : 'text-[#615A52]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="flex-1">
                      <h3
                        className={`font-display text-3xl sm:text-4xl font-normal tracking-tight transition-transform duration-200 group-hover:translate-x-1 ${
                          isActive ? 'text-[#141413]' : 'text-[#141413]/75'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#615A52] max-w-lg">
                        {service.description}
                      </p>
                    </div>
                  </button>

                  {/* Mobile Inline Preview Frame for Active Discipline */}
                  {isActive && (
                    <div className="lg:hidden pb-7">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#141413]">
                        <img
                          src={service.previewImage}
                          alt={service.title}
                          referrerPolicy="no-referrer"
                          style={{ filter: service.previewFilter }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

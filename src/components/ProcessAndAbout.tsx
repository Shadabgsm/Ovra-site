import { motion } from 'motion/react';
import { BRAND_FULL_EMBLEM_SRC, PROCESS_STEPS, STUDIO_CONFIG } from '../data/studioData';

export function ProcessAndAbout() {
  return (
    <>
      {/* Section 7: Creative Process — Minimal Editorial Timeline */}
      <section className="w-full bg-[#FAF3EB] text-[#141413] py-24 sm:py-32 border-b border-[#DFD3C3]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
          <div className="max-w-2xl pb-16">
            <h2 className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-[#141413]">
              Simple Process. Exceptional Results.
            </h2>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Hairline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-3 left-0 right-0 h-px bg-[#DFD3C3]"
            />

            {/* Mobile Vertical Hairline */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-2 bottom-2 left-3 w-px bg-[#DFD3C3]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative pl-10 lg:pl-0 lg:pt-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-1.5 lg:left-0 lg:top-[7px] w-2.5 h-2.5 rounded-full bg-[#141413]"
                  />
                  <span className="font-mono-tech text-xs text-[#8C7355]">
                    {step.number} —
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-normal text-[#141413]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#615A52] max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Minimal Editorial About */}
      <section
        id="about"
        className="w-full bg-[#FAF3EB] text-[#141413] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="max-w-[320px]">
                <img
                  src={BRAND_FULL_EMBLEM_SRC}
                  alt={`${STUDIO_CONFIG.brandName} — ${STUDIO_CONFIG.brandTagline}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7 max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#8C7355] mb-4">
                ABOUT THE STUDIO
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#141413]"
                style={{ textWrap: 'balance' }}
              >
                Post-production built on patience, rhythm, and restraint.
              </h2>
              <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#615A52]">
                {STUDIO_CONFIG.brandName} is an independent editing and color grading
                studio partnering with wedding filmmakers, commercial directors, and event
                producers worldwide. Every cut is shaped around natural human pacing,
                calibrated skin tones, and honest cinema texture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

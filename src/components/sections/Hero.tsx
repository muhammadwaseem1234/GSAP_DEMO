'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = ['5+ years', '250+ projects', '120+ clients', 'Chennai India'];

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      className="w-full pt-[72px] lg:pt-[80px] pb-8 lg:pb-12"
      ref={ref}
    >
      {/* Outer padding — narrow gutter to expose page background at edges */}
      <div className="px-3 sm:px-4 lg:px-5">
        {/* Video container — wide cinematic ratio */}
        <div
          className="relative w-full rounded-2xl lg:rounded-3xl overflow-hidden bg-[#0e0f10]"
          style={{ aspectRatio: '16 / 6.5' }}
        >
          {/* Video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            playsInline
            autoPlay
            loop
            muted
            aria-hidden="true"
          >
            <source
              src="https://servd-made-byshape.b-cdn.net/production/uploads/videos/showreel-2024-portrait_cropped.mp4"
              type="video/mp4"
            />
          </video>

          {/* Content panel — flush top-left, always dark bg */}
          <div className="absolute top-0 left-0 z-20 flex flex-col">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="flex items-center gap-2 bg-[#0e0f10] px-4 pt-4 pb-3 lg:px-6 lg:pt-5 lg:pb-3.5"
            >
              <span className="text-gray-400 text-sm leading-none">•</span>
              <span className="text-sm font-light text-gray-200 tracking-wide">
                Hiya, we&apos;re WaseemStudio
              </span>
              <span className="text-sm">👋</span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="bg-[#0e0f10] px-4 lg:px-6"
            >
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.05]"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 3.6rem)' }}
              >
                AI automation &amp;<br />
                development agency<br />
                for modern businesses.
              </h1>
            </motion.div>

            {/* CTAs + Stats */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="bg-[#0e0f10] rounded-br-2xl lg:rounded-br-3xl px-4 pt-4 pb-5 lg:px-6 lg:pt-5 lg:pb-6"
            >
              {/* Buttons row */}
              <div className="flex flex-wrap items-center gap-3 mb-3.5">
                {/* Primary CTA — white pill */}
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-white text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-gray-100 transition-colors"
                >
                  Start a project
                  <svg
                    className="w-3 h-3 fill-current"
                    viewBox="0 0 384 512"
                    aria-hidden="true"
                  >
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                  </svg>
                </a>

                {/* Secondary CTA — text link */}
                <a
                  href="/work"
                  className="inline-flex items-center gap-2 text-sm font-light text-gray-300 hover:text-white transition-colors group"
                >
                  View our work
                  <svg
                    className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 384 512"
                    aria-hidden="true"
                  >
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                  </svg>
                </a>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap items-center gap-x-0 gap-y-1">
                {stats.map((s, i) => (
                  <div key={s} className="flex items-center">
                    {i > 0 && (
                      <span
                        className="text-gray-600 mx-2.5 text-xs select-none"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                    <span className="text-xs font-light text-gray-400">{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="w-full pt-20 pb-10 lg:pt-32 lg:pb-16 xl:pt-40" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20">
        {/* Video Container */}
        <div className="relative w-full rounded-2xl lg:rounded-3xl overflow-hidden aspect-[9/16] md:aspect-square lg:aspect-video bg-gray-100 dark:bg-[#161718]">
          <video
            className="w-full h-full absolute top-0 left-0 object-cover"
            playsInline
            autoPlay
            loop
            muted
            aria-hidden="true"
          >
            <source
              src="https://servd-made-byshape.b-cdn.net/production/uploads/videos/showreel-2024-portrait_cropped.mp4"
              type="video/mp4"
              media="(max-width: 1023px)"
            />
            <source
              src="https://servd-made-byshape.b-cdn.net/production/uploads/videos/shape-showreel-2024_looping-v3.mp4"
              type="video/mp4"
              media="(min-width: 1024px)"
            />
          </video>

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Content overlay */}
          <div className="absolute top-0 left-0 z-20 flex flex-col items-start lg:left-16 xl:left-32">
            {/* Greeting badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-[#0e0f10] px-3 py-2 lg:px-5 flex items-center gap-2 rounded-b-xl lg:rounded-b-2xl"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-700 dark:text-gray-200">Hiya, we&apos;re Airbil</span>
              <span className="animate-wave inline-block">👋</span>
            </motion.div>

            {/* Hero Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-[#0e0f10] -mt-px"
            >
              <h1 className="!text-2xl sm:!text-4xl md:!text-5xl xl:!text-6xl 2xl:!text-7xl tracking-tight text-gray-800 dark:text-white leading-none px-3 pt-0 pb-3 lg:px-5 lg:pb-4">
                <span className="block">AI automation &amp;</span>
                <span className="block">development agency</span>
                <span className="block">for modern businesses.</span>
              </h1>
            </motion.div>

            {/* CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white dark:bg-[#0e0f10] rounded-br-2xl lg:rounded-br-3xl px-3 pb-3 pt-1 lg:px-5 lg:pb-5"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <MagneticButton href="/contact" variant="dark">Start a project</MagneticButton>
                <a href="/work" className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors group">
                  <span>View our work</span>
                  <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 384 512">
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                  </svg>
                </a>
              </div>
              {/* Stats row */}
              <div className="hidden lg:flex flex-wrap items-center gap-x-3 gap-y-1 pt-2">
                {[
                  { val: '5+', label: 'years' },
                  { val: '250+', label: 'projects' },
                  { val: '120+', label: 'clients' },
                  { val: 'Chennai', label: 'India' },
                ].map((s, i) => (
                  <div key={s.label} className="flex items-center gap-3">
                    {i > 0 && <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">·</span>}
                    <span className="text-xs font-light text-gray-400">{s.val} {s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Hidden SVG filter for gooey effect */}
      <svg width="0" height="0" className="absolute overflow-hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </section>
  );
}

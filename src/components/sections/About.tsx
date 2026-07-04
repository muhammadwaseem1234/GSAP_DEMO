'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';

const stats = [
  { value: '5+', label: 'Years in business' },
  { value: '250+', label: 'Projects delivered' },
  { value: '120+', label: 'Businesses served' },
  { value: '6', label: 'Countries' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section className="w-full py-20 lg:py-28 2xl:py-36" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20">
        <div className="flex flex-wrap lg:flex-nowrap gap-12 lg:gap-0 items-start">
          {/* Left: Heading */}
          <div className="w-full lg:w-1/2 lg:pr-16">
            <motion.div {...fadeUp(0)} className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">Who are we?</span>
            </motion.div>
            <motion.h2 {...fadeUp(0.1)} className="text-2xl md:text-3xl xl:text-4xl 2xl:text-5xl tracking-tight text-gray-800 dark:text-white leading-tight">
              An AI automation and development company helping businesses automate operations, build intelligent platforms, and scale with AI.
            </motion.h2>
          </div>

          {/* Right: Description + Stats + CTAs */}
          <div className="w-full lg:w-1/2">
            <motion.p {...fadeUp(0.15)} className="text-base text-gray-500 dark:text-gray-400 font-light leading-7 mb-8">
              Founded in 2020, Airbil is an AI automation agency and software development company headquartered in Chennai, Tamil Nadu, India. We specialise in{' '}
              <a href="/services/ai-automation" className="underline hover:text-gray-800 dark:hover:text-white transition-colors">AI automation systems</a>,{' '}
              <a href="/services/multi-agent-ai" className="underline hover:text-gray-800 dark:hover:text-white transition-colors">multi-agent AI workflows</a>,{' '}
              <a href="/services/voice-ai-agents" className="underline hover:text-gray-800 dark:hover:text-white transition-colors">voice AI agents</a>, and{' '}
              <a href="/services/custom-web-platforms" className="underline hover:text-gray-800 dark:hover:text-white transition-colors">custom web platform development</a>.
              Our clients span healthcare, finance, retail, manufacturing, logistics, and professional services across India, the United Kingdom, the United States, and the UAE.
            </motion.p>

            {/* Stats */}
            <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6 py-7 border-t border-b border-gray-100 dark:border-[#222325] mb-8">
              {stats.map(s => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-2xl lg:text-3xl font-display font-bold tracking-tight text-gray-800 dark:text-white mb-1">{s.value}</span>
                  <span className="text-xs font-light text-gray-400 dark:text-gray-500 leading-tight">{s.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.25)} className="flex flex-wrap gap-3">
              <MagneticButton href="/about" variant="primary">About Airbil</MagneticButton>
              <MagneticButton href="/contact" variant="accent">Start a project</MagneticButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

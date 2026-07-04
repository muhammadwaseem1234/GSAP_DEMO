'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    sub: 'We begin with a deep dive into your business processes, pain points, and goals.',
    body: 'Every engagement starts with understanding your operations before recommending any technology. We map your current workflows, identify bottlenecks, and define the outcomes that would create the most value.',
  },
  {
    num: '02',
    title: 'Strategy',
    sub: 'We map out an AI automation strategy aligned with your business objectives.',
    body: 'We identify the highest-impact workflows to automate and the right tools to build them on. You receive a clear roadmap with milestones, timelines, and measurable KPIs before a single line of code is written.',
  },
  {
    num: '03',
    title: 'Development',
    sub: 'Our engineers design and build your solution using best-in-class tools.',
    body: 'Using LangChain, n8n, and leading LLM APIs alongside modern web platforms built on React, Next.js, and TypeScript. Every feature is built to be robust, maintainable, and ready to scale.',
  },
  {
    num: '04',
    title: 'Deployment',
    sub: 'We deploy to scalable cloud infrastructure with full documentation and handover.',
    body: 'Performance monitoring, staging environments, and full handover support are in place from day one. Your team receives comprehensive documentation so you can operate and extend the system confidently.',
  },
  {
    num: '05',
    title: 'Optimisation',
    sub: 'Post-launch, we monitor performance and continuously improve your AI systems.',
    body: 'Based on real usage data and your feedback, we iterate rapidly to improve accuracy, speed, and reliability. Our retainer packages keep your systems sharp as your business evolves.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  return (
    <section className="w-full py-20 lg:py-28 bg-gray-50 dark:bg-[#161718]" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20">
        <div className="flex flex-wrap lg:flex-nowrap gap-12 lg:gap-20">
          {/* Left */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">How we work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white mb-6 leading-tight"
            >
              From discovery to deployment — and beyond
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed"
            >
              We follow a structured, collaborative process that keeps you informed and in control at every stage — from the first call to post-launch optimisation.
            </motion.p>

            {/* Visual indicator */}
            <div className="hidden lg:flex flex-col gap-2 mt-10">
              {steps.map((s, i) => (
                <button
                  key={s.num}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-3 text-left group transition-all duration-300 ${active === i ? '' : 'opacity-40 hover:opacity-70'}`}
                >
                  <div className={`w-1 h-8 rounded-full transition-all duration-300 ${active === i ? 'bg-[#ccff33]' : 'bg-gray-200 dark:bg-[#333538]'}`} />
                  <span className="text-sm font-light text-gray-700 dark:text-white">{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="w-full lg:w-7/12">
            <div className="space-y-0">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="border-t border-gray-200 dark:border-[#222325] last:border-b"
                >
                  <button
                    onClick={() => setActive(active === i ? -1 : i)}
                    className="w-full flex items-center gap-5 py-5 text-left group"
                  >
                    <span className="text-xs text-gray-300 dark:text-gray-600 w-6 flex-shrink-0">{step.num}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-display font-semibold tracking-tight text-gray-800 dark:text-white group-hover:text-[#ccff33] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-400 dark:text-gray-500 font-light mt-0.5">{step.sub}</p>
                    </div>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200 dark:border-[#333538] transition-all duration-300 ${active === i ? 'bg-[#ccff33] border-[#ccff33]' : ''}`}>
                      <svg
                        className={`w-3 h-3 fill-current transition-transform duration-300 ${active === i ? 'rotate-45 text-gray-900' : 'text-gray-400'}`}
                        viewBox="0 0 384 512"
                      >
                        <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                      </svg>
                    </div>
                  </button>
                  <AnimatePresence>
                    {active === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed pb-6 pl-11">
                          {step.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

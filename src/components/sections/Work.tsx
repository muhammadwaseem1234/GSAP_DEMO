'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    title: 'End-to-end AI automation pipeline for a logistics operation',
    tags: ['AI Automation', 'n8n', 'LLM'],
    desc: 'We built a multi-step automation that monitors shipment data, flags exceptions, and triggers notifications across 6 integrated platforms — reducing manual ops time by 70%.',
    gradient: 'from-slate-800 to-slate-900',
    accent: '#ccff33',
  },
  {
    title: 'AI-powered support system that handles thousands of interactions daily',
    tags: ['Voice AI', 'Multi-Agent'],
    desc: 'A voice AI agent and multi-agent backend that triages, resolves, and escalates customer queries — deployed across phone, email, and live chat.',
    gradient: 'from-zinc-800 to-zinc-900',
    accent: '#a3e635',
  },
  {
    title: 'Retrieval-augmented knowledge assistant for a healthcare provider',
    tags: ['RAG', 'Custom Platform'],
    desc: 'A secure, HIPAA-aligned knowledge retrieval system that helps clinical staff surface accurate answers from thousands of documents in seconds.',
    gradient: 'from-neutral-800 to-neutral-900',
    accent: '#ccff33',
  },
  {
    title: 'Modernising operations for a fast-scaling fintech company',
    tags: ['Digital Transformation', 'Web Platform'],
    desc: 'End-to-end rebuild of the company\'s internal tools — a unified dashboard, API integrations, and automated reporting across 12 data sources.',
    gradient: 'from-gray-800 to-gray-900',
    accent: '#d4ff4d',
  },
];

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="w-full py-20 lg:py-28" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">Our Work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white max-w-sm"
            >
              AI automation &amp; development projects
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors group"
          >
            View all projects
            <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 384 512">
              <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
            </svg>
          </motion.a>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.a
              key={i}
              href="/work"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-gray-50 dark:bg-[#161718] hover:shadow-xl transition-shadow duration-500 cursor-pointer"
            >
              {/* Visual */}
              <div className={`relative w-full aspect-video bg-gradient-to-br ${project.gradient} overflow-hidden flex items-center justify-center`}>
                {/* Decorative blob */}
                <div
                  className="absolute w-40 h-40 rounded-full opacity-20 blur-3xl transition-transform duration-700 group-hover:scale-150"
                  style={{ background: project.accent }}
                />
                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                {/* Corner "expand" icon on hover */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-3 h-3 fill-current text-white rotate-45" viewBox="0 0 384 512">
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-[#222325] text-gray-500 dark:text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-display font-semibold tracking-tight text-gray-800 dark:text-white leading-snug mb-3 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed flex-1">
                  {project.desc}
                </p>
                <div className="flex items-center gap-2 mt-5 text-sm text-gray-400 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-white transition-colors">
                  <span>Read case study</span>
                  <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 384 512">
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

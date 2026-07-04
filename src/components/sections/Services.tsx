'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    number: '01',
    title: 'AI Automation',
    href: '/services/ai-automation',
    desc: 'Eliminate manual work with intelligent, end-to-end automation pipelines that connect your tools, data sources, and teams.',
    tags: ['n8n', 'LangChain', 'Zapier', 'Make'],
  },
  {
    number: '02',
    title: 'Custom Web Platforms',
    href: '/services/custom-web-platforms',
    desc: 'Modern, scalable web applications built for your business — from internal tools to consumer-facing platforms.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
  },
  {
    number: '03',
    title: 'Multi-Agent AI',
    href: '/services/multi-agent-ai',
    desc: 'Orchestrate complex workflows with coordinated AI agents that reason, plan, and act autonomously across your systems.',
    tags: ['CrewAI', 'AutoGen', 'LangGraph', 'OpenAI'],
  },
  {
    number: '04',
    title: 'Voice AI Agents',
    href: '/services/voice-ai-agents',
    desc: 'Conversational AI that handles real business interactions — customer calls, support tickets, appointment scheduling and more.',
    tags: ['ElevenLabs', 'Twilio', 'Deepgram', 'VAPI'],
  },
  {
    number: '05',
    title: 'Digital Transformation',
    href: '/services/digital-transformation',
    desc: 'Modernize your infrastructure with connected systems, data pipelines, and AI-ready architecture.',
    tags: ['Cloud Migration', 'API Integration', 'Data Engineering'],
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="w-full py-20 lg:py-28 bg-gray-50 dark:bg-[#161718]" ref={ref}>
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
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">What we do</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white"
            >
              Services built for<br />the AI era
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors group"
          >
            View all services
            <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 384 512">
              <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
            </svg>
          </motion.a>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.a
              key={service.number}
              href={service.href}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 py-7 border-t border-gray-200 dark:border-[#222325] last:border-b cursor-pointer"
            >
              {/* Number */}
              <span className="text-xs font-light text-gray-300 dark:text-gray-600 w-8 flex-shrink-0">{service.number}</span>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl lg:text-2xl tracking-tight text-gray-800 dark:text-white group-hover:text-gray-600 dark:group-hover:text-[#ccff33] transition-colors font-display">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Desc */}
              <p className="flex-1 text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed sm:max-w-xs lg:max-w-sm">
                {service.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 sm:justify-end sm:min-w-[200px]">
                {service.tags.map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-[#222325] text-gray-500 dark:text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex w-8 flex-shrink-0 justify-end">
                <svg className="w-4 h-4 fill-current text-gray-300 dark:text-gray-600 group-hover:text-[#ccff33] group-hover:rotate-45 transition-all duration-300" viewBox="0 0 384 512">
                  <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

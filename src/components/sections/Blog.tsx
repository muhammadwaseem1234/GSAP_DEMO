'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const posts = [
  {
    category: 'AI Automation',
    title: 'How we built a 6-step AI automation pipeline that saved 200 hours a month',
    excerpt: 'A deep dive into how we architected, tested, and deployed an end-to-end automation for a logistics client using n8n and LangChain.',
    readTime: '8 min read',
    date: 'May 2026',
    color: 'from-indigo-900 to-blue-950',
  },
  {
    category: 'Multi-Agent AI',
    title: 'Multi-agent systems: when one AI isn\'t enough',
    excerpt: 'We explore the architecture decisions behind building coordinated AI agent teams — and when they outperform single-model approaches.',
    readTime: '6 min read',
    date: 'May 2026',
    color: 'from-slate-800 to-slate-950',
  },
  {
    category: 'Voice AI',
    title: 'Voice AI in 2026: the state of real-time conversational agents',
    excerpt: 'Latency, naturalness, and reliability — an honest look at the current limitations and impressive capabilities of today\'s voice AI stack.',
    readTime: '10 min read',
    date: 'Apr 2026',
    color: 'from-violet-900 to-purple-950',
  },
  {
    category: 'Development',
    title: 'Why we still choose Next.js for every client platform we build',
    excerpt: 'Server components, App Router, and the deployment story — here\'s our engineering rationale for recommending Next.js in 2026.',
    readTime: '5 min read',
    date: 'Apr 2026',
    color: 'from-gray-800 to-gray-950',
  },
];

export default function Blog() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="w-full py-20 lg:py-28 bg-gray-50 dark:bg-[#161718] overflow-hidden" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20 mb-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">Our Blog</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white"
            >
              Ideas shaping our work
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors group"
          >
            Read all posts
            <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 384 512">
              <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
            </svg>
          </motion.a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="px-3 sm:px-6 xl:px-12 2xl:px-20"
      >
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2.3 },
            1280: { slidesPerView: 2.8 },
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          className="pb-12"
        >
          {posts.map((post, i) => (
            <SwiperSlide key={i}>
              <a href="/blog" className="group block h-full cursor-pointer">
                {/* Cover image */}
                <div className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${post.color} mb-5`}>
                  <div className="absolute inset-0 flex items-end p-5">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-3 h-3 fill-current text-white rotate-45" viewBox="0 0 384 512">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                    </svg>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-light">{post.date}</span>
                  <span className="text-gray-200 dark:text-gray-700" aria-hidden>·</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-light">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-display font-semibold tracking-tight text-gray-800 dark:text-white leading-snug mb-2 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}

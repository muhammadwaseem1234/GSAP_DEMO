'use client';

import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    quote: "Airbil built us an AI automation pipeline that cut our order processing time by 65%. The team was incredibly thorough — they understood our logistics pain points before writing a single line of code.",
    name: "Rajesh Kumar",
    role: "Head of Operations",
    company: "SwiftLog India",
    initials: "RK",
    color: "#ccff33",
  },
  {
    quote: "We brought Airbil in to modernise our customer support. The voice AI agent they built now handles 40% of our inbound volume autonomously. Genuinely impressed by the quality and speed of delivery.",
    name: "Sarah Mitchell",
    role: "CEO",
    company: "ClearDesk UK",
    initials: "SM",
    color: "#a3e635",
  },
  {
    quote: "The RAG-powered knowledge assistant Airbil built for our clinical team has transformed how our staff find information. It's accurate, fast, and our doctors love it.",
    name: "Dr. Priya Nair",
    role: "Chief Medical Officer",
    company: "MedCore Health",
    initials: "PN",
    color: "#ccff33",
  },
  {
    quote: "Airbil rebuilt our entire internal platform from scratch — dashboards, APIs, reporting — in just 10 weeks. The quality was exceptional and they were proactive communicators throughout.",
    name: "Michael Chen",
    role: "CTO",
    company: "Fintrix",
    initials: "MC",
    color: "#d4ff4d",
  },
  {
    quote: "Working with Airbil felt like having a senior tech team embedded in our business. They asked the right questions, challenged our assumptions where needed, and delivered results that actually moved the needle.",
    name: "Fatima Al-Rashid",
    role: "VP Product",
    company: "Nexora UAE",
    initials: "FA",
    color: "#ccff33",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="w-full py-20 lg:py-28 overflow-hidden" ref={ref}>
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
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">Client Testimonials</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white"
            >
              See what our clients have<br className="hidden lg:block" /> to say about us
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="/testimonials"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors group"
          >
            View all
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
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="h-full bg-gray-50 dark:bg-[#161718] rounded-2xl p-7 flex flex-col justify-between min-h-[260px]">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4" viewBox="0 0 24 24" fill="#ccff33">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-gray-900"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-white leading-tight">{t.name}</div>
                    <div className="text-xs text-gray-400 dark:text-gray-500 font-light">{t.role}, {t.company}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}

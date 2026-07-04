'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/components/ui/ThemeToggle';
import MagneticButton from '@/components/ui/MagneticButton';
import { cn } from '@/lib/utils';

const services = [
  { href: '/services/ai-automation', title: 'AI Automation', desc: 'Eliminate manual work with intelligent pipelines' },
  { href: '/services/custom-web-platforms', title: 'Custom Web Platforms', desc: 'Modern, scalable applications built for your business' },
  { href: '/services/multi-agent-ai', title: 'Multi-Agent AI', desc: 'Orchestrate complex workflows with coordinated AI agents' },
  { href: '/services/voice-ai-agents', title: 'Voice AI Agents', desc: 'Conversational AI that handles real business interactions' },
  { href: '/services/digital-transformation', title: 'Digital Transformation', desc: 'Modernize your infrastructure with connected systems' },
];

const aboutLinks = [
  { href: '/about', title: 'About Us', desc: 'An AI-native agency built for modern businesses' },
  { href: '/meet-the-team', title: 'Meet the Team', desc: 'The people building Airbil' },
  { href: '/testimonials', title: 'Testimonials', desc: 'What our clients say about us' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const aboutRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dropdownVariants = {
    hidden: { opacity: 0, y: -8, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } },
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-[100] flex justify-center py-2 lg:py-3 pointer-events-none">
        <div className="w-full max-w-[99vw] px-2 pointer-events-auto">
          <header className={cn(
            'flex flex-wrap items-center justify-between rounded-2xl lg:rounded-full transition-all duration-500 px-2 py-1 lg:px-4',
            scrolled
              ? 'bg-white/95 dark:bg-[#161718]/95 backdrop-blur-md shadow-lg shadow-black/5 dark:shadow-black/30'
              : 'bg-transparent'
          )}>

            {/* Logo */}
            <div className="flex-shrink-0 ml-2">
              <a href="/" className="flex items-center gap-2" aria-label="Airbil home">
                <div className="w-28 h-10 lg:w-32 lg:h-11 relative flex items-center">
                  <span className="font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                    <b>Waseem</b>Studio
                    <span className="text-[#ccff33]">.</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-7">

                {/* Services dropdown */}
                <li ref={servicesRef} className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}>
                  <a href="/services" className="text-sm font-light text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-[#ccff33] transition-colors">
                    Services
                  </a>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-[560px] bg-white dark:bg-[#1a1b1d] rounded-2xl shadow-2xl p-6 z-50"
                      >
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-[#1a1b1d] rotate-45 rounded-sm" />
                        <div className="flex gap-4">
                          <div className="flex-1 space-y-1">
                            {services.map(s => (
                              <a key={s.href} href={s.href}
                                className="block px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-[#222325] transition-colors group">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-800 dark:text-white font-medium">{s.title}</span>
                                  <svg className="w-3 h-3 fill-current text-gray-400 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all" viewBox="0 0 384 512"><path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" /></svg>
                                </div>
                                <p className="text-xs text-gray-400 dark:text-gray-400 font-light mt-0.5">{s.desc}</p>
                              </a>
                            ))}
                          </div>
                          <div className="w-44">
                            <a href="/services" className="flex flex-col h-full bg-gray-50 dark:bg-[#222325] rounded-xl p-4 group">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-800 dark:text-white">View all Services</span>
                                <svg className="w-3.5 h-3.5 fill-current text-gray-400 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all" viewBox="0 0 384 512"><path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" /></svg>
                              </div>
                              <p className="text-xs text-gray-400 font-light">Explore the full range of intelligent systems and platforms we build</p>
                              <div className="mt-auto pt-4 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 h-20 flex items-center justify-center">
                                <div className="w-8 h-8 rounded-full bg-[#ccff33] opacity-30" />
                              </div>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li><a href="/work" className="text-sm font-light text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-[#ccff33] transition-colors">Work</a></li>

                {/* About dropdown */}
                <li ref={aboutRef} className="relative"
                  onMouseEnter={() => setAboutOpen(true)}
                  onMouseLeave={() => setAboutOpen(false)}>
                  <a href="/about" className="text-sm font-light text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-[#ccff33] transition-colors">
                    About
                  </a>
                  <AnimatePresence>
                    {aboutOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-[480px] bg-white dark:bg-[#1a1b1d] rounded-2xl shadow-2xl p-6 z-50"
                      >
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-[#1a1b1d] rotate-45 rounded-sm" />
                        <div className="flex gap-4">
                          <div className="flex-1 space-y-1">
                            {aboutLinks.map(l => (
                              <a key={l.href} href={l.href}
                                className="block px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-[#222325] transition-colors group">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-800 dark:text-white font-medium">{l.title}</span>
                                  <svg className="w-3 h-3 fill-current text-gray-400 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all" viewBox="0 0 384 512"><path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" /></svg>
                                </div>
                                <p className="text-xs text-gray-400 font-light mt-0.5">{l.desc}</p>
                              </a>
                            ))}
                          </div>
                          <div className="w-40">
                            <a href="#showreel" className="flex flex-col h-full bg-gray-50 dark:bg-[#222325] rounded-xl p-4 group">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-800 dark:text-white">Watch Showreel</span>
                              </div>
                              <p className="text-xs text-gray-400 font-light">See how we&apos;ve helped businesses scale with AI</p>
                              <div className="mt-auto pt-4 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 h-20 flex items-end justify-start p-2">
                                <div className="w-7 h-7 rounded-full bg-[#ccff33] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                  <svg className="w-2.5 h-2.5 fill-current text-gray-900" viewBox="0 0 384 512"><path d="M384 256L0 32v448l384-224z" /></svg>
                                </div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li><a href="/blog" className="text-sm font-light text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-[#ccff33] transition-colors">Blog</a></li>
                <li><a href="/contact" className="text-sm font-light text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-[#ccff33] transition-colors">Contact</a></li>
              </ul>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 pr-1">
              <ThemeToggle />
              <div className="hidden lg:block">
                <MagneticButton href="/contact" variant="primary">Start a project</MagneticButton>
              </div>
              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                aria-label="Toggle menu"
              >
                <span className={cn('block w-5 h-0.5 bg-gray-700 dark:bg-white transition-all duration-300', mobileOpen && 'rotate-45 translate-y-2')} />
                <span className={cn('block w-5 h-0.5 bg-gray-700 dark:bg-white transition-all duration-300', mobileOpen && 'opacity-0')} />
                <span className={cn('block w-5 h-0.5 bg-gray-700 dark:bg-white transition-all duration-300', mobileOpen && '-rotate-45 -translate-y-2')} />
              </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="basis-full overflow-hidden lg:hidden w-full"
                >
                  <nav className="py-6 px-4 space-y-4">
                    <p className="text-xs text-gray-400 font-light">Have a look around...</p>
                    {[
                      { href: '/services', label: 'Services' },
                      { href: '/work', label: 'Work' },
                      { href: '/about', label: 'About' },
                      { href: '/blog', label: 'Blog' },
                      { href: '/contact', label: 'Contact' },
                    ].map(link => (
                      <a key={link.href} href={link.href}
                        className="block text-3xl font-display font-bold tracking-tight text-gray-800 dark:text-white hover:text-[#ccff33] transition-colors"
                        onClick={() => setMobileOpen(false)}>
                        {link.label}
                      </a>
                    ))}
                    <div className="pt-2">
                      <MagneticButton href="/contact" variant="dark">Start a project</MagneticButton>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>
        </div>
      </div>

      {/* Overlay for dropdowns */}
      <AnimatePresence>
        {(servicesOpen || aboutOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] pointer-events-none"
          />
        )}
      </AnimatePresence>
    </>
  );
}

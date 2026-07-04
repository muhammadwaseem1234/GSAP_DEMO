import { ArrowUpRight } from 'lucide-react';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const socials = [
  { href: 'https://www.linkedin.com/company/airbil', icon: LinkedinIcon, label: 'LinkedIn' },
  { href: 'https://twitter.com/airbilco', icon: TwitterIcon, label: 'Twitter/X' },
  { href: 'https://www.instagram.com/airbil.ai/', icon: InstagramIcon, label: 'Instagram' },
  { href: 'https://github.com/Airbil', icon: GithubIcon, label: 'GitHub' },
];

const services = [
  { href: '/services/ai-automation', label: 'AI Automation' },
  { href: '/services/multi-agent-ai', label: 'Multi-Agent AI' },
  { href: '/services/voice-ai-agents', label: 'Voice AI Agents' },
  { href: '/services/custom-web-platforms', label: 'Custom Web Platforms' },
  { href: '/services/digital-transformation', label: 'Digital Transformation' },
];

const company = [
  { href: '/about', label: 'About Us' },
  { href: '/meet-the-team', label: 'Meet the Team' },
  { href: '/work', label: 'Our Work' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/blog', label: 'Blog' },
];

// const socials = [
//   { href: 'https://www.linkedin.com/company/airbil', icon: Linkedin, label: 'LinkedIn' },
//   { href: 'https://twitter.com/airbilco', icon: Twitter, label: 'Twitter/X' },
//   { href: 'https://www.instagram.com/airbil.ai/', icon: Instagram, label: 'Instagram' },
//   { href: 'https://github.com/Airbil', icon: Github, label: 'GitHub' },
// ];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0e0f10] border-t border-gray-100 dark:border-[#222325]">
      {/* CTA Banner */}
      <div className="bg-[#ccff33] py-16 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl lg:text-5xl font-display font-bold tracking-tight text-gray-900 leading-tight">
              Ready to automate &amp;<br />build with AI?
            </h2>
            <p className="text-gray-700 mt-3 font-light max-w-md">
              Book a free 30-minute discovery call. No commitment, just clarity.
            </p>
          </div>
          <a
            href="/contact"
            className="group inline-flex items-center gap-3 bg-gray-900 text-white px-7 py-4 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors whitespace-nowrap"
          >
            Start a project
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="/" className="inline-block mb-4">
              <span className="font-display font-bold text-2xl text-gray-900 dark:text-white">
                Airbil<span className="text-[#ccff33]">.</span>
              </span>
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-xs">
              An AI automation and development agency helping businesses automate operations, build intelligent platforms, and scale with AI.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-gray-200 dark:border-[#333538] flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[#ccff33] hover:text-[#ccff33] transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-5">Services</h3>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s.href}>
                  <a href={s.href} className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-light transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-5">Company</h3>
            <ul className="space-y-3">
              {company.map(c => (
                <li key={c.href}>
                  <a href={c.href} className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-light transition-colors">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-5">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@airbil.co" className="text-sm text-gray-600 dark:text-gray-300 hover:text-[#ccff33] font-light transition-colors">
                  hello@airbil.co
                </a>
              </li>
              <li>
                <a href="tel:+919952023960" className="text-sm text-gray-600 dark:text-gray-300 hover:text-[#ccff33] font-light transition-colors">
                  +91 99520 23960
                </a>
              </li>
              <li className="text-sm text-gray-400 dark:text-gray-500 font-light">
                Chennai, Tamil Nadu<br />India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-gray-100 dark:border-[#222325] flex flex-col sm:flex-row justify-between gap-4 items-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 font-light">
            &copy; {year} Airbil. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-xs text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-light transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-xs text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

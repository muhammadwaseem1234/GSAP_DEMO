'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import MagneticButton from '@/components/ui/MagneticButton';
import { Mail, Phone, MapPin } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const services = [
  'AI Automation',
  'Custom Web Platform',
  'Multi-Agent AI',
  'Voice AI Agents',
  'Digital Transformation',
  'Not sure yet',
];

const inputClass = "w-full bg-gray-50 dark:bg-[#1a1b1d] border border-gray-200 dark:border-[#333538] rounded-xl px-4 py-3.5 text-sm text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#ccff33] focus:ring-1 focus:ring-[#ccff33] transition-all";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    console.log(data);
    reset();
  };

  return (
    <section className="w-full py-20 lg:py-28" ref={ref}>
      <div className="px-3 sm:px-6 xl:px-12 2xl:px-20">
        <div className="flex flex-wrap lg:flex-nowrap gap-12 lg:gap-20">
          {/* Left: CTA */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-700 dark:bg-gray-300" />
              <span className="text-sm font-light text-gray-600 dark:text-gray-300">Get in touch</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl tracking-tight text-gray-800 dark:text-white mb-6 leading-tight"
            >
              Do you like what you see?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-10"
            >
              We&apos;d love to hear about your project. Tell us a little about what you&apos;re looking to build, and we&apos;ll get back to you within one business day.
            </motion.p>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="space-y-5"
            >
              <a href="mailto:hello@airbil.co" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1a1b1d] flex items-center justify-center flex-shrink-0 group-hover:bg-[#ccff33] transition-colors">
                  <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">hello@airbil.co</span>
              </a>
              <a href="tel:+919952023960" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1a1b1d] flex items-center justify-center flex-shrink-0 group-hover:bg-[#ccff33] transition-colors">
                  <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">+91 99520 23960</span>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1a1b1d] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300">Chennai, Tamil Nadu, India</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            {isSubmitSuccessful ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-gray-50 dark:bg-[#161718] rounded-2xl p-12 text-center">
                <div className="w-14 h-14 rounded-full bg-[#ccff33] flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 fill-current text-gray-900" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold text-gray-800 dark:text-white mb-2">Message sent!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-light">We&apos;ll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-gray-50 dark:bg-[#161718] rounded-2xl p-8">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      {...register('name')}
                      placeholder="Your name *"
                      className={cn(inputClass, errors.name && 'border-red-400 dark:border-red-500')}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="Email address *"
                      className={cn(inputClass, errors.email && 'border-red-400 dark:border-red-500')}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Company */}
                <input
                  {...register('company')}
                  placeholder="Company name (optional)"
                  className={inputClass}
                />

                {/* Service */}
                <div>
                  <select
                    {...register('service')}
                    className={cn(inputClass, 'cursor-pointer', errors.service && 'border-red-400 dark:border-red-500')}
                  >
                    <option value="">What do you need? *</option>
                    {services.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-xs text-red-500 mt-1.5">{errors.service.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder="Tell us about your project... *"
                    className={cn(inputClass, 'resize-none', errors.message && 'border-red-400 dark:border-red-500')}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1.5">{errors.message.message}</p>}
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-light">
                    We&apos;ll reply within one business day.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center gap-0 rounded-full bg-[#ccff33] text-gray-900 font-semibold text-sm overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    <span className="px-5 py-2.5 leading-none whitespace-nowrap">
                      {isSubmitting ? 'Sending...' : 'Send message'}
                    </span>
                    <span className="w-9 h-9 flex items-center justify-center bg-[#ccff33] -ml-2 rounded-full flex-shrink-0 group-hover:translate-x-1 transition-transform">
                      <svg className="w-3 h-3 fill-current transition-transform group-hover:rotate-45" viewBox="0 0 384 512">
                        <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
                      </svg>
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

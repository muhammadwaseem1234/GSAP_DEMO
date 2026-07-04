'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'dark' | 'accent' | 'ghost';
}

export default function MagneticButton({ children, className, href, onClick, variant = 'primary' }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses = {
    primary: 'bg-[#ccff33] text-gray-900',
    dark: 'bg-black text-white dark:bg-white dark:text-black',
    accent: 'bg-gray-200 text-gray-900 dark:bg-[#333538] dark:text-white',
    ghost: 'border border-gray-200 text-gray-700 dark:border-[#333538] dark:text-white',
  };

  const arrowVariantClasses = {
    primary: 'bg-[#ccff33] text-gray-900',
    dark: 'bg-black text-white dark:bg-white dark:text-black',
    accent: 'bg-gray-200 text-gray-900 dark:bg-[#333538] dark:text-white',
    ghost: 'border border-gray-200 text-gray-700 dark:border-[#333538] dark:text-white',
  };

  const inner = (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('group relative inline-flex items-center cursor-pointer select-none', className)}
      onClick={onClick}
    >
      <div className={cn('flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-sm leading-none overflow-hidden relative', variantClasses[variant])}>
        <span className="relative z-10 whitespace-nowrap">{children}</span>
      </div>
      <div className={cn('flex items-center justify-center -ml-2 w-9 h-9 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1', arrowVariantClasses[variant])}>
        <svg className="w-3 h-3 fill-current transition-transform duration-300 group-hover:rotate-45" viewBox="0 0 384 512">
          <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z"/>
        </svg>
      </div>
    </motion.div>
  );

  if (href) {
    return <a href={href} className="inline-flex">{inner}</a>;
  }

  return inner;
}

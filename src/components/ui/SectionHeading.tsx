'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  badge,
  center = true,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'mb-12',
        center && 'text-center',
        className
      )}
    >
      {badge && (
        <span className={cn(
          'inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4',
          light
            ? 'bg-white/20 text-white'
            : 'bg-primary/10 text-primary'
        )}>
          {badge}
        </span>
      )}
      <h2 className={cn(
        'text-3xl md:text-4xl lg:text-5xl font-bold mb-4',
        light ? 'text-white' : 'text-text-primary'
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          'text-lg md:text-xl max-w-2xl',
          center && 'mx-auto',
          light ? 'text-white/80' : 'text-text-secondary'
        )}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

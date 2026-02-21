'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxSectionProps {
  backgroundImage?: string;
  backgroundColor?: string;
  height?: string;
  speed?: number;
  overlay?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function ParallaxSection({
  backgroundImage,
  backgroundColor,
  height = '60vh',
  speed = 0.3,
  overlay = true,
  children,
  className,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100 * speed, 100 * speed], {
    clamp: true,
  });

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className || ''}`}
      style={{ height }}
    >
      {/* Parallax background scoped to this section */}
      <motion.div
        className="absolute inset-0 w-full h-[130%] -top-[15%]"
        style={{
          y,
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : undefined,
          backgroundColor: backgroundColor || undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark gradient overlay for text readability */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        {children}
      </div>
    </div>
  );
}

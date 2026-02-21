'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxHeroProps {
  backgroundImage?: string;
  backgroundColor?: string;
  height?: string;
  speed?: number;
  overlay?: boolean;
  children: React.ReactNode;
}

export default function ParallaxHero({
  backgroundImage,
  backgroundColor,
  height = '100vh',
  speed = 0.5,
  overlay = true,
  children,
}: ParallaxHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 1000], [0, 1000 * speed], {
    clamp: false,
  });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{ height }}
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        {children}
      </div>
    </div>
  );
}

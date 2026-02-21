'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
  containerClassName?: string;
}

export default function ParallaxImage({
  src,
  alt,
  speed = 0.2,
  className,
  containerClassName,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-50 * speed, 50 * speed],
    { clamp: true },
  );

  const scale = 1 + speed * 0.5;

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${containerClassName || ''}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover ${className || ''}`}
      />
    </div>
  );
}

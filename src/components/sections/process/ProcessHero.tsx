'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ProcessHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[60vh] min-h-[400px] overflow-hidden flex items-center">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
        <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-accent/10" />
      </motion.div>
      <div className="absolute inset-0 bg-black/15" />

      <motion.div style={{ opacity }} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-medium mb-6">
            Our Process
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            From Herbal Pastures to{' '}
            <span className="text-accent-light">Your Doorstep</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Every drop of Honest Cow milk goes through a meticulous journey of organic feeding, hygienic
            collection, rigorous testing, and temperature-controlled delivery.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

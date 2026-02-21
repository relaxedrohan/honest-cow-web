'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Button from '@/components/ui/Button';

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-20 -bottom-20"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-dark to-primary" />
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 -translate-y-1/2" />
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-white/5" />
      </motion.div>

      <div className="absolute inset-0 bg-black/10" />

      {/* Floating decorative elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['20px', '-40px']) }}
        className="absolute top-16 right-[15%] text-6xl opacity-20"
      >
        🥛
      </motion.div>
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['30px', '-30px']) }}
        className="absolute bottom-16 left-[10%] text-5xl opacity-15"
      >
        🐄
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Start Your Daily Fresh Delivery Today
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            Join 500+ families who wake up to farm-fresh, organic dairy at their doorstep every morning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg">
              Download the App
            </Button>
            <Button
              variant="ghost"
              size="lg"
              href="/contact"
              className="text-white border-2 border-white/30 hover:bg-white/10"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

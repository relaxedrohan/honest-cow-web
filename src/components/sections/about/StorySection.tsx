'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

export default function StorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  return (
    <section ref={ref} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
              Born from a Love for{' '}
              <span className="text-primary">Pure Dairy</span>
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Honest Cow started with a simple question: Why can&apos;t urban families get the same pure,
                fresh milk that farm families drink every day?
              </p>
              <p>
                Growing up in rural Rajasthan, our founder saw firsthand how heritage Indian cow breeds like
                Gir and Sahiwal produced the most nutritious, naturally sweet milk. But in cities, families
                were stuck with processed, preservative-laden milk from unknown sources.
              </p>
              <p>
                We set out to change that. We built our own organic dairy farm, brought together the finest
                heritage breed cows, created a herbal feeding program rooted in Ayurveda, and developed a
                technology-driven delivery system that brings farm-fresh milk to your doorstep within hours
                of collection.
              </p>
              <p className="font-semibold text-text-primary">
                Today, Honest Cow serves over 500 families daily with pure, tested, organic dairy — exactly
                as nature intended.
              </p>
            </div>
          </motion.div>

          {/* Parallax Image */}
          <motion.div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg">
            <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[10%] -bottom-[10%]">
              <Image
                src="/images/about/farm.svg"
                alt="Honest Cow dairy farm"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

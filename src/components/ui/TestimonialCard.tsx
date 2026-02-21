'use client';

import { motion } from 'motion/react';

interface TestimonialCardProps {
  name: string;
  city: string;
  rating: number;
  quote: string;
  index?: number;
}

export default function TestimonialCard({
  name,
  city,
  rating,
  quote,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-card rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <div className="flex mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < rating ? 'text-accent' : 'text-border'}>
            ★
          </span>
        ))}
      </div>
      <p className="text-text-secondary mb-6 italic leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="font-semibold text-text-primary">{name}</p>
        <p className="text-sm text-text-tertiary">{city}</p>
      </div>
    </motion.div>
  );
}

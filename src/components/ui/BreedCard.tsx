'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

interface BreedCardProps {
  name: string;
  origin: string;
  image: string;
  description: string;
  milkCharacteristics: string;
  avgYield: string;
  index?: number;
}

export default function BreedCard({
  name,
  origin,
  image,
  description,
  milkCharacteristics,
  avgYield,
  index = 0,
}: BreedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-56 bg-primary/5 flex items-center justify-center overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={200}
          height={150}
          className="object-contain"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-2xl font-bold text-text-primary">{name}</h3>
          <span className="text-sm px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">
            {origin}
          </span>
        </div>
        <p className="text-text-secondary text-sm mb-4 leading-relaxed">{description}</p>
        <div className="border-t border-divider pt-4 space-y-2">
          <div className="flex items-start gap-2">
            <span className="text-primary font-bold text-sm">Milk:</span>
            <span className="text-sm text-text-secondary">{milkCharacteristics}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold text-sm">Yield:</span>
            <span className="text-sm text-text-secondary">{avgYield}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

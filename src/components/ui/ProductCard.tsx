'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  name: string;
  price: number;
  unit: string;
  image: string;
  description: string;
  features: string[];
  index?: number;
}

export default function ProductCard({
  name,
  price,
  unit,
  image,
  description,
  features,
  index = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
    >
      <div className="relative h-48 bg-primary/5 flex items-center justify-center overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={120}
          height={120}
          className="object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-text-primary mb-1">{name}</h3>
        <p className="text-2xl font-bold text-primary mb-3">
          ₹{price}<span className="text-sm font-normal text-text-tertiary">/{unit}</span>
        </p>
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2">
          {features.map((feature) => (
            <span
              key={feature}
              className="text-xs px-3 py-1 rounded-full bg-primary/8 text-primary font-medium"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

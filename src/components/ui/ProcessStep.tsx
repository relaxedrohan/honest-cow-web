'use client';

import { motion } from 'motion/react';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  index?: number;
}

export default function ProcessStep({
  number,
  title,
  description,
  index = 0,
}: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-4 mb-8"
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div>
        <h4 className="text-lg font-semibold text-text-primary mb-1">{title}</h4>
        <p className="text-text-secondary leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

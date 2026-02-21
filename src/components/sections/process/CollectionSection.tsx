'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import ProcessStep from '@/components/ui/ProcessStep';
import { PROCESS_STEPS } from '@/lib/constants';

export default function CollectionSection() {
  const { collection } = PROCESS_STEPS;

  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Content (left on desktop) */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                Step 2
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
                {collection.title}
              </h2>
              <p className="text-text-secondary mb-8">{collection.subtitle}</p>
            </motion.div>

            {collection.steps.map((step, index) => (
              <ProcessStep
                key={step.title}
                number={index + 1}
                title={step.title}
                description={step.description}
                index={index}
              />
            ))}
          </div>

          {/* Sticky Image (right on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 lg:sticky lg:top-24"
          >
            <div className="relative h-[350px] lg:h-[450px] rounded-2xl overflow-hidden bg-primary/5 flex items-center justify-center">
              <Image
                src="/images/process/milking.svg"
                alt="Hygienic milk collection"
                width={300}
                height={250}
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

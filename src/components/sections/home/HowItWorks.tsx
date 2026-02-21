'use client';

import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Download & Subscribe',
    description: 'Get the Honest Cow app and choose your preferred milk type, quantity, and delivery schedule.',
    icon: '📱',
  },
  {
    number: '02',
    title: 'We Source Fresh',
    description: 'Our heritage cows are milked fresh every morning. Your milk comes from Gir, Sahiwal, and Red Sindhi breeds.',
    icon: '🐄',
  },
  {
    number: '03',
    title: 'Quality Tested Daily',
    description: 'Every batch is tested for fat content, purity, and freshness before packaging.',
    icon: '🔬',
  },
  {
    number: '04',
    title: 'Delivered to Your Door',
    description: 'Farm-fresh milk arrives at your doorstep by 7 AM in insulated, temperature-controlled packaging.',
    icon: '🏠',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          badge="How It Works"
          title="Farm to Doorstep in 4 Steps"
          subtitle="Getting fresh, organic dairy delivered daily is simple."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-primary/15" />
              )}

              <div className="text-4xl mb-4">{step.icon}</div>
              <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                STEP {step.number}
              </span>
              <h3 className="text-xl font-bold text-text-primary mb-2">{step.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import ContactForm from '@/components/ui/ContactForm';
import { COMPANY_INFO } from '@/lib/constants';

export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative h-[40vh] min-h-[300px] overflow-hidden flex items-center">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 -top-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
        </motion.div>
        <div className="absolute inset-0 bg-black/15" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h1>
            <p className="text-lg text-white/80">
              Have questions? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-2xl p-8 shadow-md"
            >
              <h2 className="text-2xl font-bold text-text-primary mb-6">Send us a message</h2>
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {[
                {
                  icon: '📞',
                  title: 'Phone',
                  value: COMPANY_INFO.phone,
                  subtitle: 'Mon-Sun, 6 AM - 8 PM',
                },
                {
                  icon: '✉️',
                  title: 'Email',
                  value: COMPANY_INFO.email,
                  subtitle: 'We reply within 24 hours',
                },
                {
                  icon: '📍',
                  title: 'Address',
                  value: COMPANY_INFO.address,
                  subtitle: 'Visit our farm (by appointment)',
                },
                {
                  icon: '⏰',
                  title: 'Working Hours',
                  value: COMPANY_INFO.hours,
                  subtitle: 'Including weekends and holidays',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-card rounded-2xl p-6 shadow-sm flex gap-4 items-start"
                >
                  <span className="text-3xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">{item.title}</h3>
                    <p className="text-text-primary">{item.value}</p>
                    <p className="text-text-tertiary text-sm mt-1">{item.subtitle}</p>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="bg-primary/5 rounded-2xl h-48 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl block mb-2">🗺️</span>
                  <p className="text-text-tertiary text-sm">Map coming soon</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

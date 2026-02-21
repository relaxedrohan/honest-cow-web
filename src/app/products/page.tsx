'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/ui/ProductCard';
import Button from '@/components/ui/Button';
import { PRODUCTS } from '@/lib/constants';

export default function ProductsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const milkProducts = PRODUCTS.filter((p) => p.category === 'MILK');
  const otherProducts = PRODUCTS.filter((p) => p.category !== 'MILK');

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative h-[50vh] min-h-[350px] overflow-hidden flex items-center">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 -top-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary-light" />
          <div className="absolute top-10 right-20 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-accent/10" />
        </motion.div>
        <div className="absolute inset-0 bg-black/15" />
        <motion.div style={{ opacity }} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Our Dairy Products
            </h1>
            <p className="text-lg text-white/80 max-w-xl mx-auto">
              Farm-fresh, organic dairy from heritage Indian breeds. No preservatives, no compromises.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Milk Products */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            badge="Fresh Milk"
            title="Our Milk Collection"
            subtitle="Choose from heritage breed cow milk, creamy buffalo milk, or premium A2 Gir cow milk."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {milkProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                unit={product.unit}
                image={product.image}
                description={product.description}
                features={product.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Other Products */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            badge="Dairy Products"
            title="Fresh Dairy Essentials"
            subtitle="All made daily from our pure, organic milk. No preservatives, no additives."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                unit={product.unit}
                image={product.image}
                description={product.description}
                features={product.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Ready to Try Farm-Fresh Dairy?
            </h2>
            <p className="text-text-secondary mb-8">
              Download the Honest Cow app to subscribe and get daily deliveries.
            </p>
            <Button variant="primary" size="lg">
              Download the App
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}

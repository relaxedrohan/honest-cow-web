'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/ui/ProductCard';
import Button from '@/components/ui/Button';
import { PRODUCTS } from '@/lib/constants';

export default function ProductShowcase() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          badge="Our Products"
          title="Farm-Fresh Dairy Products"
          subtitle="From heritage Indian cow breeds, collected fresh every morning and delivered to your doorstep."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.slice(0, 4).map((product, index) => (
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

        <div className="text-center mt-12">
          <Button href="/products" variant="secondary">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}

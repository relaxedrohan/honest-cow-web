'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import BreedCard from '@/components/ui/BreedCard';
import { HERITAGE_BREEDS } from '@/lib/constants';

export default function BreedsSection() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          badge="Heritage Breeds"
          title="Our Heritage Indian Breeds"
          subtitle="We raise India's finest indigenous dairy breeds, each selected for their superior milk quality and natural hardiness."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HERITAGE_BREEDS.map((breed, index) => (
            <BreedCard
              key={breed.name}
              name={breed.name}
              origin={breed.origin}
              image={breed.image}
              description={breed.description}
              milkCharacteristics={breed.milkCharacteristics}
              avgYield={breed.avgYield}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

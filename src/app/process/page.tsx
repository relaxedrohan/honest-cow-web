import type { Metadata } from 'next';
import FeedingSection from '@/components/sections/process/FeedingSection';
import CollectionSection from '@/components/sections/process/CollectionSection';
import QualitySection from '@/components/sections/process/QualitySection';
import DeliverySection from '@/components/sections/process/DeliverySection';
import ProcessHero from '@/components/sections/process/ProcessHero';

export const metadata: Metadata = {
  title: 'Our Process - Honest Cow | From Farm to Doorstep',
  description: 'Discover how Honest Cow brings pure organic dairy to your doorstep. From herbal feeding to quality testing to same-day delivery.',
};

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <FeedingSection />
      <CollectionSection />
      <QualitySection />
      <DeliverySection />
    </>
  );
}

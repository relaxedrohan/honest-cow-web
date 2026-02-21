import type { Metadata } from 'next';
import StorySection from '@/components/sections/about/StorySection';
import MissionSection from '@/components/sections/about/MissionSection';
import BreedsSection from '@/components/sections/about/BreedsSection';

export const metadata: Metadata = {
  title: 'About Us - Honest Cow | Pure Organic Dairy',
  description: 'Learn about Honest Cow\'s mission to bring pure, organic dairy from heritage Indian cow breeds to your doorstep.',
};

export default function AboutPage() {
  return (
    <>
      <StorySection />
      <MissionSection />
      <BreedsSection />
    </>
  );
}

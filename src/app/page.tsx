import HeroSection from '@/components/sections/home/HeroSection';
import ProductShowcase from '@/components/sections/home/ProductShowcase';
import HowItWorks from '@/components/sections/home/HowItWorks';
import WhyChooseUs from '@/components/sections/home/WhyChooseUs';
import StatsSection from '@/components/sections/home/StatsSection';
import TestimonialsSection from '@/components/sections/home/TestimonialsSection';
import CTASection from '@/components/sections/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <HowItWorks />
      <WhyChooseUs />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

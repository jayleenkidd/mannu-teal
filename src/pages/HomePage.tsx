import HeroSection from '../components/home/HeroSection';
import QuickBooking from '../components/home/QuickBooking';
import ServicesPreview from '../components/home/ServicesPreview';
import LocalPackagesPreview from '../components/home/LocalPackagesPreview';
import FleetPreview from '../components/home/FleetPreview';
import DestinationsPreview from '../components/home/DestinationsPreview';
import PricingPreview from '../components/home/PricingPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialsSection from '../components/home/TestimonialsSection';
import HowItWorks from '../components/home/HowItWorks';
import AboutPreview from '../components/home/AboutPreview';
import TravelGuidePreview from '../components/home/TravelGuidePreview';
import MapSection from '../components/home/MapSection';
import FaqPreview from '../components/home/FaqPreview';
import CtaBanner from '../components/home/CtaBanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBooking />
      <ServicesPreview />
      <LocalPackagesPreview />
      <FleetPreview />
      <PricingPreview />
      <WhyChooseUs />
      <DestinationsPreview />
      <HowItWorks />
      <AboutPreview />
      <TestimonialsSection />
      <TravelGuidePreview />
      <FaqPreview />
      <MapSection />
      <CtaBanner />
    </>
  );
}

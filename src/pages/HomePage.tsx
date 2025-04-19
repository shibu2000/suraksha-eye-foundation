import Hero from '../components/home/Hero';
import ServiceHighlights from '../components/home/ServiceHighlights';
import ImpactCounter from '../components/home/ImpactCounter';
import TestimonialSlider from '../components/home/TestimonialSlider';
import CallToAction from '../components/home/CallToAction';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <ServiceHighlights />
      <ImpactCounter />
      <TestimonialSlider />
      <CallToAction />
    </div>
  );
};

export default HomePage;
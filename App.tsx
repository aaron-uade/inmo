import './index.css';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { FeaturedProperties } from './FeaturedProperties';
import { Testimonials } from './Testimonials';
import { CTASection } from './CTASection';
import { Footer } from './Footer';

function App() {
  return (
    <div className="bg-white">
      <Navbar brandName="RealEstate Pro" />
      <HeroSection />
      <FeaturedProperties />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;

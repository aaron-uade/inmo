import './styles/index.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProperties } from './components/FeaturedProperties';
import { Testimonials } from './components/Testimonials';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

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

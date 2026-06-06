import './styles/index.css';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProperties } from './components/FeaturedProperties';
import { Testimonials } from './components/Testimonials';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { AdminPage } from './pages/AdminPage';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="flex items-center justify-between bg-gray-800 text-white px-6 py-3 sticky top-0 z-10">
          <h1 className="text-xl font-bold">RealEstate Pro - Admin</h1>
          <button
            onClick={() => setIsAdmin(false)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold transition"
          >
            ← Volver al Sitio
          </button>
        </div>
        <AdminPage />
      </div>
    );
  }

  return (
    <div className="bg-white">
      <Navbar brandName="RealEstate Pro" />
      <HeroSection />
      <FeaturedProperties />
      <Testimonials />
      <CTASection />
      <Footer />
      
      {/* Admin Access Button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setIsAdmin(true)}
          className="px-4 py-2 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 transition font-semibold text-sm"
          title="Acceso a administración"
        >
          🔧 Admin
        </button>
      </div>
    </div>
  );
}

export default App;

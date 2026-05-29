import { FaSearch, FaArrowRight } from 'react-icons/fa';
import { COLORS } from '../constants/colors';

export const HeroSection: React.FC = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-20"
      style={{
        backgroundImage:
          'linear-gradient(135deg, rgba(45, 80, 22, 0.7) 0%, rgba(201, 125, 62, 0.6) 100%), url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&h=900&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="container-main text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Find Your Dream Property Today
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-100 leading-relaxed">
          Discover premium residential and commercial properties tailored to your lifestyle. Your perfect home awaits.
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-12 max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Location, address, or ZIP code"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                style={{ '--tw-ring-color': COLORS.primary } as any}
              />
            </div>
            <button
              className="md:w-auto px-8 py-3 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:scale-105"
              style={{
                backgroundColor: COLORS.secondary,
              }}
            >
              <FaSearch size={18} />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-8 py-4 bg-white text-lg font-bold rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{
              color: COLORS.primary,
            }}
          >
            <span>Explore Properties</span>
            <FaArrowRight size={18} />
          </button>
          <button
            className="px-8 py-4 border-2 border-white text-white text-lg font-bold rounded-lg transition-all duration-200 hover:bg-white hover:bg-opacity-10"
          >
            Schedule a Consultation
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 text-center">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold">2500+</h3>
            <p className="text-gray-200 mt-2">Properties</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold">5000+</h3>
            <p className="text-gray-200 mt-2">Happy Clients</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold">50+</h3>
            <p className="text-gray-200 mt-2">Cities</p>
          </div>
        </div>
      </div>
    </section>
  );
};

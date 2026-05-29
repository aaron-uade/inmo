import { FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { COLORS } from '../constants/colors';

export const CTASection: React.FC = () => {
  return (
    <section id="contact" className="py-20" style={{ backgroundColor: COLORS.primary }}>
      <div className="container-main text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl mb-8 text-green-100 leading-relaxed">
              Our expert team is ready to help you find the perfect property. Schedule a personalized consultation today.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-full"
                  style={{ backgroundColor: 'rgba(212, 175, 55, 0.2)' }}
                >
                  <FaPhone size={20} style={{ color: COLORS.accent }} />
                </div>
                <div>
                  <p className="text-sm text-green-100">Call us</p>
                  <p className="text-lg font-semibold">1-800-REALESTATE</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-full"
                  style={{ backgroundColor: 'rgba(212, 175, 55, 0.2)' }}
                >
                  <FaEnvelope size={20} style={{ color: COLORS.accent }} />
                </div>
                <div>
                  <p className="text-sm text-green-100">Email us</p>
                  <p className="text-lg font-semibold">hello@realestateprо.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div
            className="bg-white rounded-xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: COLORS.primary }}>
              Schedule a Consultation
            </h3>

            <form className="space-y-4">
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: COLORS.textPrimary }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: COLORS.textPrimary }}
                >
                  Email
                </label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: COLORS.textPrimary }}
                >
                  Phone
                </label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: COLORS.textPrimary }}
                >
                  Message
                </label>
                <textarea
                  className="input-field h-24 resize-none"
                  placeholder="Tell us what you're looking for..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg"
                style={{
                  backgroundColor: COLORS.secondary,
                }}
              >
                <span>Schedule Now</span>
                <FaArrowRight />
              </button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              We'll respond within 2 hours during business hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

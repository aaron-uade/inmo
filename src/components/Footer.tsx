import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { COLORS } from '../constants/colors';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: COLORS.charcoal }}>
      {/* Main Footer */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              RealEstate<span style={{ color: COLORS.secondary }}>Pro</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner in finding premium properties and real estate solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: `${COLORS.primary}30`, color: COLORS.primary }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = COLORS.primary;
                  (e.target as HTMLElement).style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = `${COLORS.primary}30`;
                  (e.target as HTMLElement).style.color = COLORS.primary;
                }}
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: `${COLORS.primary}30`, color: COLORS.primary }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = COLORS.primary;
                  (e.target as HTMLElement).style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = `${COLORS.primary}30`;
                  (e.target as HTMLElement).style.color = COLORS.primary;
                }}
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: `${COLORS.primary}30`, color: COLORS.primary }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = COLORS.primary;
                  (e.target as HTMLElement).style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = `${COLORS.primary}30`;
                  (e.target as HTMLElement).style.color = COLORS.primary;
                }}
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: `${COLORS.primary}30`, color: COLORS.primary }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = COLORS.primary;
                  (e.target as HTMLElement).style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = `${COLORS.primary}30`;
                  (e.target as HTMLElement).style.color = COLORS.primary;
                }}
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#featured" className="text-gray-400 hover:text-white transition-colors">
                  Browse Properties
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Our Agents
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Career
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Information</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt size={18} style={{ color: COLORS.secondary, marginTop: '4px' }} />
                <span className="text-gray-400">
                  123 Real Estate Blvd<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone size={18} style={{ color: COLORS.secondary }} />
                <a href="tel:+18006435235" className="text-gray-400 hover:text-white transition-colors">
                  1-800-REALESTATE
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope size={18} style={{ color: COLORS.secondary }} />
                <a href="mailto:hello@realestate.com" className="text-gray-400 hover:text-white transition-colors">
                  hello@realestate.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center py-8">
          <p className="text-gray-500 text-sm">
            © {currentYear} RealEstatePro. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-4 md:mt-0">
            Built with <span style={{ color: COLORS.secondary }}>❤</span> for real estate professionals
          </p>
        </div>
      </div>
    </footer>
  );
};

import { useState } from 'react';
import { FaBars, FaTimes, FaHome } from 'react-icons/fa';
import { COLORS } from '../constants/colors';

interface NavbarProps {
  brandName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ brandName = 'RealEstate Pro' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Featured Properties', href: '#featured' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-md"
      style={{ borderBottom: `3px solid ${COLORS.primary}` }}
    >
      <div className="container-main flex items-center justify-between py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-bold">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: COLORS.primary }}
          >
            <FaHome className="text-white text-xl" />
          </div>
          <span style={{ color: COLORS.primary }}>{brandName}</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-medium transition-colors duration-200 hover:text-opacity-70"
              style={{ color: COLORS.textPrimary }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = COLORS.primary)
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = COLORS.textPrimary)
              }
            >
              {link.label}
            </a>
          ))}
          <button
            className="btn-primary"
            style={{
              backgroundColor: COLORS.secondary,
              borderColor: COLORS.secondary,
            }}
          >
            Sign In
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors duration-200"
          style={{ color: COLORS.primary }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          className="md:hidden bg-gray-50 border-t border-gray-200"
          style={{ borderTopColor: COLORS.mediumGray }}
        >
          <div className="container-main py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-2 font-medium transition-colors duration-200"
                style={{ color: COLORS.textPrimary }}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full btn-primary" style={{ backgroundColor: COLORS.secondary }}>
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

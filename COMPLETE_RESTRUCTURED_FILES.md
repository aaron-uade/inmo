# COMPLETE RESTRUCTURED FILE CONTENTS

This document contains all file contents for the restructured project.
Copy these contents to the appropriate files in the new folder structure.

═══════════════════════════════════════════════════════════════════════════════
1. src/types/Property.ts
═══════════════════════════════════════════════════════════════════════════════

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  location: string;
  city: string;
  state: string;
  zipCode: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: 'house' | 'apartment' | 'condo' | 'land' | 'commercial';
  imageUrl: string;
  images: string[];
  featured: boolean;
  rating: number;
  reviews: number;
  amenities: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle: string;
  clientImage: string;
  rating: number;
  text: string;
  propertyTitle?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}


═══════════════════════════════════════════════════════════════════════════════
2. src/types/index.ts (BARREL EXPORT)
═══════════════════════════════════════════════════════════════════════════════

export type { Property, Testimonial, NavLink, ContactInfo } from './Property';


═══════════════════════════════════════════════════════════════════════════════
3. src/constants/colors.ts
═══════════════════════════════════════════════════════════════════════════════

// Real Estate Color Palette - Premium and Professional
export const COLORS = {
  primary: '#2D5016',
  primaryLight: '#4A7C2C',
  primaryDark: '#1A2E0A',
  secondary: '#C97D3E',
  secondaryLight: '#E8A866',
  secondaryDark: '#8B5A2B',
  accent: '#D4AF37',
  accentLight: '#F4D976',
  white: '#FFFFFF',
  lightGray: '#F8F9FA',
  mediumGray: '#E8EAED',
  darkGray: '#4A5568',
  charcoal: '#1F2937',
  black: '#000000',
  success: '#27AE60',
  error: '#E74C3C',
  warning: '#F39C12',
  info: '#3498DB',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
};

export const SPACING = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
  xxxl: '4rem',
};

export const BORDER_RADIUS = {
  none: '0',
  sm: '0.125rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '1rem',
  full: '9999px',
};

export const FONT_SIZES = {
  xs: '0.75rem',
  sm: '0.875rem',
  md: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
};

export const FONT_WEIGHTS = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};

export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};

export const ANIMATION = {
  fast: '150ms',
  base: '200ms',
  slow: '300ms',
  slower: '500ms',
};

export const EASE = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
};


═══════════════════════════════════════════════════════════════════════════════
4. src/constants/index.ts (BARREL EXPORT)
═══════════════════════════════════════════════════════════════════════════════

export { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, FONT_WEIGHTS, SHADOWS, ANIMATION, EASE } from './colors';


═══════════════════════════════════════════════════════════════════════════════
5. src/hooks/useProperties.ts
═══════════════════════════════════════════════════════════════════════════════

import type { Property, Testimonial } from '../types';

export const useProperties = () => {
  const mockProperties: Property[] = [
    {
      id: '1',
      title: 'Modern Luxury Villa with Ocean View',
      description: 'Stunning waterfront property featuring 4 bedrooms, smart home technology, and private beach access.',
      price: 2500000,
      currency: 'USD',
      location: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipCode: '33139',
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 4500,
      propertyType: 'house',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600607687644-c173492dc358?w=800&h=600&fit=crop',
      ],
      featured: true,
      rating: 4.8,
      reviews: 12,
      amenities: ['Swimming Pool', 'Smart Home', 'Gym', 'Home Theater', 'Beach Access'],
      createdAt: '2024-01-15',
      updatedAt: '2024-05-20',
    },
    {
      id: '2',
      title: 'Contemporary Downtown Apartment',
      description: 'Sleek 2-bedroom apartment in the heart of downtown with rooftop access and city views.',
      price: 850000,
      currency: 'USD',
      location: '456 Downtown Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 1200,
      propertyType: 'apartment',
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      ],
      featured: true,
      rating: 4.6,
      reviews: 8,
      amenities: ['Rooftop Terrace', 'Gym', 'Doorman', 'Parking'],
      createdAt: '2024-02-01',
      updatedAt: '2024-05-18',
    },
    {
      id: '3',
      title: 'Suburban Family Home with Yard',
      description: '3-bedroom suburban home perfect for families. Includes landscaped yard and two-car garage.',
      price: 650000,
      currency: 'USD',
      location: '789 Maple Street',
      city: 'Austin',
      state: 'TX',
      zipCode: '78704',
      bedrooms: 3,
      bathrooms: 2.5,
      squareFeet: 2200,
      propertyType: 'house',
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      ],
      featured: true,
      rating: 4.7,
      reviews: 15,
      amenities: ['Backyard', 'Garage', 'Garden', 'Patio'],
      createdAt: '2024-01-20',
      updatedAt: '2024-05-19',
    },
    {
      id: '4',
      title: 'Luxury Penthouse Suite',
      description: 'Exclusive penthouse with 360-degree city views, private elevator, and premium finishes.',
      price: 3200000,
      currency: 'USD',
      location: '101 Elite Tower',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      bedrooms: 5,
      bathrooms: 4,
      squareFeet: 5500,
      propertyType: 'apartment',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
      ],
      featured: true,
      rating: 4.9,
      reviews: 20,
      amenities: ['Concierge', 'Infinity Pool', 'Spa', 'Wine Cellar', 'Private Elevator'],
      createdAt: '2024-01-10',
      updatedAt: '2024-05-20',
    },
  ];

  return mockProperties;
};

export const useTestimonials = () => {
  const mockTestimonials: Testimonial[] = [
    {
      id: '1',
      clientName: 'Sarah Anderson',
      clientTitle: 'Business Owner',
      clientImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Amazing experience! The team was professional and found us the perfect home in just two weeks. Highly recommended!',
      propertyTitle: 'Modern Luxury Villa with Ocean View',
    },
    {
      id: '2',
      clientName: 'Michael Chen',
      clientTitle: 'Finance Executive',
      clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Exceptional service from start to finish. The agents knew the market inside and out. Could not have asked for better support.',
      propertyTitle: 'Luxury Penthouse Suite',
    },
    {
      id: '3',
      clientName: 'Emma Rodriguez',
      clientTitle: 'Designer',
      clientImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Found my dream home through this platform. The interface is intuitive and the team is incredibly responsive. Best decision ever!',
      propertyTitle: 'Contemporary Downtown Apartment',
    },
    {
      id: '4',
      clientName: 'James Thompson',
      clientTitle: 'Entrepreneur',
      clientImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      rating: 4.5,
      text: 'Great selection of properties and very helpful staff. Closed the deal smoothly and moved in within a month.',
      propertyTitle: 'Suburban Family Home with Yard',
    },
  ];

  return mockTestimonials;
};


═══════════════════════════════════════════════════════════════════════════════
6. src/components/Navbar.tsx
═══════════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { FaBars, FaTimes, FaHome } from 'react-icons/fa';
import { COLORS } from '../constants';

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


═══════════════════════════════════════════════════════════════════════════════
7. src/components/Footer.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { COLORS } from '../constants';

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


═══════════════════════════════════════════════════════════════════════════════
8. src/components/index.ts (BARREL EXPORT)
═══════════════════════════════════════════════════════════════════════════════

export { Navbar } from './Navbar';
export { Footer } from './Footer';


═══════════════════════════════════════════════════════════════════════════════
9. src/components/Sections/HeroSection.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaSearch, FaArrowRight } from 'react-icons/fa';
import { COLORS } from '../../constants';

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


═══════════════════════════════════════════════════════════════════════════════
10. src/components/Sections/PropertyCard.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import type { Property } from '../../types';
import { COLORS } from '../../constants';

interface PropertyCardProps {
  property: Property;
  onViewDetails?: (propertyId: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onViewDetails,
}) => {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: property.currency,
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <div className="card overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer group">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-200 h-64">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {property.featured && (
          <div
            className="absolute top-4 right-4 px-4 py-2 rounded-full text-white text-sm font-bold"
            style={{ backgroundColor: COLORS.secondary }}
          >
            Featured
          </div>
        )}
        {property.rating > 0 && (
          <div
            className="absolute top-4 left-4 flex items-center gap-1 bg-white px-3 py-1 rounded-full"
          >
            <FaStar size={14} style={{ color: COLORS.accent }} />
            <span className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
              {property.rating}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Price */}
        <div className="mb-3">
          <p
            className="text-3xl font-bold"
            style={{ color: COLORS.primary }}
          >
            {formattedPrice}
          </p>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 line-clamp-2" style={{ color: COLORS.textPrimary }}>
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 mb-4" style={{ color: COLORS.textSecondary }}>
          <FaMapMarkerAlt size={16} />
          <p className="text-sm">
            {property.city}, {property.state}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {property.description}
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-b border-gray-200">
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <FaBed className="text-lg" style={{ color: COLORS.primary }} />
            </div>
            <p className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
              {property.bedrooms}
            </p>
            <p className="text-xs text-gray-500">Bedrooms</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <FaBath className="text-lg" style={{ color: COLORS.primary }} />
            </div>
            <p className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
              {property.bathrooms}
            </p>
            <p className="text-xs text-gray-500">Bathrooms</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <FaRulerCombined className="text-lg" style={{ color: COLORS.primary }} />
            </div>
            <p className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
              {property.squareFeet.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">sqft</p>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {property.amenities.slice(0, 2).map((amenity, idx) => (
              <span
                key={idx}
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: `${COLORS.primary}15`,
                  color: COLORS.primary,
                }}
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 2 && (
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: `${COLORS.primary}15`,
                  color: COLORS.primary,
                }}
              >
                +{property.amenities.length - 2} more
              </span>
            )}
          </div>
        </div>

        {/* View Details Button */}
        <button
          className="w-full py-3 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg"
          style={{ backgroundColor: COLORS.primary }}
          onClick={() => onViewDetails?.(property.id)}
        >
          View Details
        </button>
      </div>
    </div>
  );
};


═══════════════════════════════════════════════════════════════════════════════
11. src/components/Sections/FeaturedProperties.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaArrowRight } from 'react-icons/fa';
import { useProperties } from '../../hooks/useProperties';
import { PropertyCard } from './PropertyCard';
import { COLORS } from '../../constants';

export const FeaturedProperties: React.FC = () => {
  const properties = useProperties();
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="featured" className="py-20 bg-gray-50">
      <div className="container-main">
        {/* Section Heading */}
        <div className="section-heading">
          <h2 style={{ color: COLORS.primary }}>Featured Properties</h2>
          <p className="text-gray-600 text-lg">
            Discover our handpicked selection of premium properties
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={(id) => console.log(`View details for property ${id}`)}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center">
          <button
            className="btn-primary flex items-center gap-3 px-8 py-4 text-lg"
            style={{
              backgroundColor: COLORS.secondary,
            }}
          >
            <span>View All Properties</span>
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};


═══════════════════════════════════════════════════════════════════════════════
12. src/components/Sections/Testimonials.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useTestimonials } from '../../hooks/useProperties';
import { COLORS } from '../../constants';

export const Testimonials: React.FC = () => {
  const testimonials = useTestimonials();

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: Math.floor(rating) }).map((_, i) => (
          <FaStar key={i} size={16} style={{ color: COLORS.accent }} />
        ))}
        {rating % 1 !== 0 && (
          <FaStar
            size={16}
            style={{ color: COLORS.accent, opacity: 0.5 }}
          />
        )}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-20">
      <div className="container-main">
        {/* Section Heading */}
        <div className="section-heading">
          <h2 style={{ color: COLORS.primary }}>What Our Clients Say</h2>
          <p className="text-gray-600 text-lg">
            Real experiences from satisfied property owners and buyers
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card p-8 border-l-4"
              style={{ borderLeftColor: COLORS.secondary }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <FaQuoteLeft
                  size={32}
                  style={{ color: COLORS.accent, opacity: 0.3 }}
                />
              </div>

              {/* Rating */}
              <div className="mb-4">{renderStars(testimonial.rating)}</div>

              {/* Testimonial Text */}
              <p
                className="text-lg mb-6 text-gray-700 leading-relaxed"
                style={{ color: COLORS.textSecondary }}
              >
                "{testimonial.text}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.clientImage}
                  alt={testimonial.clientName}
                  className="w-16 h-16 rounded-full object-cover border-2"
                  style={{ borderColor: COLORS.primary }}
                />
                <div>
                  <p
                    className="font-bold text-lg"
                    style={{ color: COLORS.textPrimary }}
                  >
                    {testimonial.clientName}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {testimonial.clientTitle}
                  </p>
                  {testimonial.propertyTitle && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: COLORS.primary }}
                    >
                      {testimonial.propertyTitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Stats */}
        <div className="flex justify-center gap-12 mt-16">
          <div className="text-center">
            <p
              className="text-4xl font-bold mb-2"
              style={{ color: COLORS.primary }}
            >
              4.8/5
            </p>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="text-center">
            <p
              className="text-4xl font-bold mb-2"
              style={{ color: COLORS.primary }}
            >
              98%
            </p>
            <p className="text-gray-600">Satisfied Clients</p>
          </div>
          <div className="text-center">
            <p
              className="text-4xl font-bold mb-2"
              style={{ color: COLORS.primary }}
            >
              1000+
            </p>
            <p className="text-gray-600">Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
};


═══════════════════════════════════════════════════════════════════════════════
13. src/components/Sections/CTASection.tsx
═══════════════════════════════════════════════════════════════════════════════

import { FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { COLORS } from '../../constants';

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


═══════════════════════════════════════════════════════════════════════════════
14. src/components/Sections/index.ts (BARREL EXPORT)
═══════════════════════════════════════════════════════════════════════════════

export { HeroSection } from './HeroSection';
export { FeaturedProperties } from './FeaturedProperties';
export { PropertyCard } from './PropertyCard';
export { Testimonials } from './Testimonials';
export { CTASection } from './CTASection';


═══════════════════════════════════════════════════════════════════════════════
15. src/styles/index.css
═══════════════════════════════════════════════════════════════════════════════

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    @apply scroll-smooth;
  }

  body {
    @apply bg-white text-gray-800 font-sans;
  }

  h1 {
    @apply text-4xl font-bold text-gray-900 md:text-5xl;
  }

  h2 {
    @apply text-3xl font-bold text-gray-900 md:text-4xl;
  }

  h3 {
    @apply text-2xl font-semibold text-gray-900;
  }

  h4 {
    @apply text-xl font-semibold text-gray-900;
  }

  p {
    @apply text-base text-gray-700 leading-relaxed;
  }

  a {
    @apply transition-colors duration-200;
  }
}

@layer components {
  .btn-primary {
    @apply inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200 shadow-md hover:shadow-lg;
  }

  .btn-secondary {
    @apply inline-block px-6 py-3 bg-secondary-600 text-white font-semibold rounded-lg hover:bg-secondary-700 transition-colors duration-200 shadow-md hover:shadow-lg;
  }

  .btn-outline {
    @apply inline-block px-6 py-3 border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors duration-200;
  }

  .btn-accent {
    @apply inline-block px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-colors duration-200 shadow-md hover:shadow-lg;
  }

  .container-main {
    @apply max-w-6xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  .card {
    @apply bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden;
  }

  .section-heading {
    @apply text-center mb-12;
  }

  .section-heading h2 {
    @apply mb-4 text-primary-600;
  }

  .section-heading p {
    @apply text-gray-600 text-lg max-w-2xl mx-auto;
  }

  .input-field {
    @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-colors duration-200;
  }

  .badge {
    @apply inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full;
  }
}

/* Custom animations */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-slide-in-up {
  animation: slideInUp 0.5s ease-out;
}

.animate-fade-in-scale {
  animation: fadeInScale 0.4s ease-out;
}


═══════════════════════════════════════════════════════════════════════════════
16. src/App.tsx
═══════════════════════════════════════════════════════════════════════════════

import './styles/index.css';
import { Navbar, Footer } from './components';
import {
  HeroSection,
  FeaturedProperties,
  Testimonials,
  CTASection,
} from './components/Sections';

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


═══════════════════════════════════════════════════════════════════════════════
17. src/main.tsx
═══════════════════════════════════════════════════════════════════════════════

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectRoot = 'C:\\Users\\usuario\\Desktop\\proyectos\\inmo';

// First, create the directories
const directories = [
  'src',
  'src\\components',
  'src\\pages',
  'src\\styles',
  'src\\constants',
  'src\\types',
  'src\\hooks',
  'src\\utils'
];

directories.forEach(dir => {
  const fullPath = path.join(projectRoot, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`Created: ${dir}`);
  }
});

// Now create all the files with correct imports
const filesContent = {
  'src\\constants\\colors.ts': `// Real Estate Color Palette - Premium and Professional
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
};`,
  
  'src\\styles\\index.css': `@tailwind base;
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
}`,

  'src\\types\\Property.ts': `export interface Property {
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
}`,

  'src\\hooks\\useProperties.ts': `import { Property, Testimonial } from '../types/Property';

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
};`
};

Object.entries(filesContent).forEach(([filePath, content]) => {
  const fullPath = path.join(projectRoot, filePath);
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`Created: ${filePath}`);
});

console.log('\n✓ Base files created successfully!');

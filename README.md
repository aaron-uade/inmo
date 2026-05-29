# RealEstate Pro - Frontend Landing Page

A modern, professional real estate e-commerce landing page built with **React**, **TypeScript**, and **Tailwind CSS**.

## 🎨 Features

- **Hero Section**: Eye-catching banner with search functionality and CTAs
- **Featured Properties**: Grid showcase of premium properties with detailed cards
- **Property Cards**: Beautiful property cards with images, pricing, amenities, and ratings
- **Testimonials**: Client reviews and success stories
- **Call-to-Action Section**: Contact form for consultations
- **Responsive Design**: Mobile-first design that works on all devices
- **Real Estate Color Palette**: Professional green and terracotta color scheme
- **Color Constants**: Centralized color management for easy customization

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Build Tool**: Vite
- **HTTP Client**: Axios (ready for backend integration)
- **Icons**: React Icons
- **State Management**: Hooks (ready to upgrade to Context API or Redux)

## 📋 Color Palette

The application uses a sophisticated real estate color scheme:

- **Primary**: Deep Forest Green (#2D5016) - Trust and Stability
- **Secondary**: Warm Terracotta (#C97D3E) - Energy and Warmth
- **Accent**: Gold (#D4AF37) - Premium and Luxury
- **Neutrals**: Professional grays for text and backgrounds

All colors are defined in `colors.ts` and can be easily customized.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── PropertyCard.tsx
│   │   ├── FeaturedProperties.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── types/
│   │   └── Property.ts
│   ├── hooks/
│   │   └── useProperties.ts
│   ├── constants/
│   │   └── colors.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── index.html
```

## 🎯 Component Overview

### Navbar
- Sticky navigation with smooth scrolling
- Responsive mobile menu
- Brand logo with custom styling

### HeroSection
- Full-screen background with overlay
- Property search bar
- Multiple CTA buttons
- Statistics display

### PropertyCard
- Image carousel ready
- Price display with currency formatting
- Property details (bedrooms, bathrooms, square footage)
- Amenity tags
- Rating and reviews
- View Details button

### FeaturedProperties
- Responsive grid (1 col mobile, 2 col tablet, 4 col desktop)
- Filter and sorting ready
- "View All Properties" CTA

### Testimonials
- Star rating display
- Client information with images
- Quote styling
- Aggregated statistics

### CTASection
- Left content with value proposition
- Right-side contact form
- Direct contact information
- Form validation ready

### Footer
- Multi-column layout
- Social media links
- Quick navigation links
- Contact information

## 🔧 Customization

### Changing Colors

Edit `colors.ts` to customize the entire color palette:

```typescript
export const COLORS = {
  primary: '#2D5016',      // Change primary color
  secondary: '#C97D3E',    // Change secondary color
  accent: '#D4AF37',       // Change accent color
  // ... more colors
};
```

The colors are used throughout the application via inline styles and Tailwind's extended theme configuration.

### Modifying Content

Update mock data in `useProperties.ts`:
- `useProperties()` - Mock property listings
- `useTestimonials()` - Mock client testimonials

## 🔌 Backend Integration

The project is structured to integrate with your Java backend:

1. **API Service Layer**: Create `src/services/api.ts` to configure Axios
2. **Environment Variables**: Add backend URL to `.env`
3. **Data Fetching**: Replace mock data with API calls
4. **Types**: Update `Property.ts` to match backend DTOs

Example API setup:
```typescript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const propertyService = {
  getProperties: async () => {
    return axios.get(`${API_BASE_URL}/properties`);
  },
  getProperty: async (id: string) => {
    return axios.get(`${API_BASE_URL}/properties/${id}`);
  },
};
```

## 📦 Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **axios**: ^1.6.0
- **react-icons**: ^4.12.0
- **tailwindcss**: ^3.4.1
- **@vitejs/plugin-react**: ^4.2.1
- **typescript**: ^5.2.2
- **vite**: ^5.0.8

## 🎨 Responsive Breakpoints

- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3-4 columns)

All components are mobile-first and fully responsive using Tailwind CSS.

## 🔮 Future Enhancements

- [ ] Property filtering and search
- [ ] Advanced image galleries
- [ ] Interactive map view
- [ ] User authentication
- [ ] Saved favorites / wishlist
- [ ] Property comparison tool
- [ ] Virtual tours
- [ ] Blog section
- [ ] Dark mode support
- [ ] Analytics integration

## 📝 License

This project is private and developed for real estate e-commerce purposes.

## 🤝 Backend Integration Notes

Ensure your Java backend provides the following API endpoints:

- `GET /api/properties` - List all properties
- `GET /api/properties/:id` - Get single property
- `POST /api/inquiries` - Submit property inquiry
- `GET /api/testimonials` - List testimonials (optional)

See the types in `Property.ts` for expected data structures.

---

Built with ❤️ for premium real estate experiences

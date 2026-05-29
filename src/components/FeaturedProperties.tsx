import { FaArrowRight } from 'react-icons/fa';
import { useProperties } from '../hooks/useProperties';
import { PropertyCard } from './PropertyCard';
import { COLORS } from '../constants/colors';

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

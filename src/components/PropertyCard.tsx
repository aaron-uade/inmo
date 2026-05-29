import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { Property } from '../types/Property';
import { COLORS } from '../constants/colors';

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

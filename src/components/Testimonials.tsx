import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useTestimonials } from '../hooks/useProperties';
import { COLORS } from '../constants/colors';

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

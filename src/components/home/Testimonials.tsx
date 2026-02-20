import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Mike Rodriguez',
      business: 'Rodriguez Roofing',
      projectType: 'Yard Signs & Banners',
      text: 'Needed signage fast for our new marketing push. Flawless execution, professional results. Swift Signs delivers.',
      rating: 5
    },
    {
      name: 'Sarah Chen',
      business: 'Westside Realty',
      projectType: 'Marketing Collateral',
      text: 'Monthly orders, consistently perfect. The quality and speed keep us coming back.',
      rating: 5
    },
    {
      name: 'James Patterson',
      business: 'The Daily Grind Coffee',
      projectType: 'Storefront Graphics',
      text: 'New location, tight deadline. Swift Signs delivered in 72 hours. Exceeded expectations.',
      rating: 5
    },
    {
      name: 'Lisa Turner',
      business: 'Turner Events',
      projectType: 'Trade Show Displays',
      text: 'Premium quality displays that command attention. Professional execution every time.',
      rating: 5
    },
    {
      name: 'David Kim',
      business: 'Kim\'s HVAC',
      projectType: 'Building Graphics',
      text: 'Transformed our storefront with stunning window graphics. Design included, first proof approved. Exceptional.',
      rating: 5
    },
    {
      name: 'Amanda Foster',
      business: 'City Council Campaign',
      projectType: 'Political Signage',
      text: 'Rush order: 500 signs, 10 banners. On-time delivery, outstanding quality. Changed the game.',
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-navy-900 mb-4">
            Client Results
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Proven performance for businesses that demand excellence.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative bg-white rounded-sm p-12 shadow-xl border border-gray-100">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-electric-500/20" />

            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-electric-500 text-electric-500" />
                ))}
              </div>

              <p className="text-2xl text-navy-900 text-center mb-8 leading-relaxed font-light">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="text-center">
                <p className="text-xl font-bold text-navy-900">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-gray-600 font-medium">
                  {testimonials[currentIndex].business}
                </p>
                <p className="text-electric-500 text-sm font-semibold mt-1 uppercase tracking-wider">
                  {testimonials[currentIndex].projectType}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-sm bg-white border border-gray-200 hover:border-electric-500 hover:bg-electric-50 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-navy-900" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-electric-500 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-sm bg-white border border-gray-200 hover:border-electric-500 hover:bg-electric-50 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-navy-900" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

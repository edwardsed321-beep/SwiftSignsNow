import { Building2, Home, Utensils, Calendar, ShoppingBag } from 'lucide-react';

const industries = [
  { name: 'Contractors', icon: Building2 },
  { name: 'Realtors', icon: Home },
  { name: 'Restaurants', icon: Utensils },
  { name: 'Events', icon: Calendar },
  { name: 'Retail', icon: ShoppingBag },
];

export function TrustStrip() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-12">
          Trusted by Industry Leaders
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center space-y-3 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              >
                <Icon className="w-12 h-12 text-navy-900" />
                <span className="text-sm font-semibold text-navy-900">
                  {industry.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

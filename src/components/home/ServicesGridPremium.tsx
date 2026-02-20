import { Building2, Award, Zap, Layers } from 'lucide-react';
import { navigate } from '../../utils/router';

const services = [
  {
    icon: Building2,
    title: 'Commercial Signage',
    description: 'Storefront displays, building graphics, and dimensional lettering that define your space.',
  },
  {
    icon: Layers,
    title: 'Large Format Printing',
    description: 'Banners, posters, wall graphics, and trade show displays that command attention.',
  },
  {
    icon: Award,
    title: 'Custom Branding',
    description: 'Cohesive visual identity across all touchpoints. From concept to installation.',
  },
  {
    icon: Zap,
    title: 'Rush Production',
    description: 'Need it now? Our 72-hour turnaround service delivers without compromising quality.',
  },
];

export function ServicesGridPremium() {
  return (
    <section className="py-32 bg-gradient-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-white scroll-reveal">What We Do</h2>
          <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
            High-impact visual solutions for businesses that refuse to blend in.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-navy-900/50 backdrop-blur-sm border border-white/10 hover:border-electric-500/50 transition-all duration-500 card-lift"
              >
                <div className="w-14 h-14 bg-electric-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-electric-500 transition-colors duration-500">
                  <Icon className="w-7 h-7 text-electric-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => navigate('/services')}
            className="btn-premium bg-white text-navy-900 hover:bg-gray-100"
          >
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
}

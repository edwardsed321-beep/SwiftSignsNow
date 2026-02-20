import {
  Flag, Home, Truck, Magnet, Square, Store,
  Calendar, Tag, PenTool, ArrowRight
} from 'lucide-react';
import { navigate } from '../../utils/router';

const iconMap = {
  flag: Flag,
  home: Home,
  truck: Truck,
  magnet: Magnet,
  square: Square,
  store: Store,
  calendar: Calendar,
  tag: Tag,
  'pen-tool': PenTool
};

export default function ServicesGrid() {
  const services = [
    {
      icon: 'flag',
      title: 'Banners',
      description: 'Indoor and outdoor vinyl banners in any size. Grommets, pole pockets, hemming available.',
    },
    {
      icon: 'home',
      title: 'Yard Signs',
      description: 'Coroplast yard signs for real estate, campaigns, events. Stakes included.',
    },
    {
      icon: 'truck',
      title: 'Vehicle Lettering',
      description: 'Vinyl lettering, partial wraps, and decals for cars, trucks, vans, and fleets.',
    },
    {
      icon: 'magnet',
      title: 'Magnets',
      description: 'Car door magnets and magnetic signs. Remove when needed, perfect for contractors.',
    },
    {
      icon: 'square',
      title: 'Window & Wall Vinyl',
      description: 'Window decals, perforated vinyl, wall graphics. Easy to apply and remove.',
    },
    {
      icon: 'store',
      title: 'Business Signage',
      description: 'Non-electrical storefront signs, A-frames, dimensional letters, and panels.',
    },
    {
      icon: 'calendar',
      title: 'Event & Tradeshow',
      description: 'Retractable banners, table covers, backdrop displays, and promotional materials.',
    },
    {
      icon: 'tag',
      title: 'Stickers & Decals',
      description: 'Custom stickers and decals in any quantity. Die-cut shapes, kiss-cut sheets.',
    },
    {
      icon: 'pen-tool',
      title: 'Design Services',
      description: 'Professional design help. From concept to print-ready files.',
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What We Make
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            No-permit, no-electrical signage and graphics. Fast production, professional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="scroll-reveal group bg-white rounded-xl p-6 border border-slate-200 hover:border-red-500 hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => navigate('/services')}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-red-600 to-orange-500 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 mb-3 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <button className="text-red-600 font-semibold text-sm flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                      <span>Get Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center space-x-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 hover:shadow-xl transition-all"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

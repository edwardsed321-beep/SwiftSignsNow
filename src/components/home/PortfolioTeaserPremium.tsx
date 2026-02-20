import { ArrowRight } from 'lucide-react';
import { navigate } from '../../utils/router';

const featuredProjects = [
  {
    id: 1,
    image: '/image.png',
    title: 'Retail Storefront',
    category: 'Window Graphics',
  },
  {
    id: 2,
    image: '/image.png',
    title: 'Trade Show Display',
    category: 'Large Format',
  },
];

export function PortfolioTeaserPremium() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-navy-900 scroll-reveal">Our Work</h2>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
            High-impact visual branding that drives results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative aspect-[4/3] image-zoom rounded-sm overflow-hidden bg-gray-900 cursor-pointer"
              onClick={() => navigate('/portfolio')}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/70 transition-all duration-500" />

              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <h3 className="text-white text-2xl font-bold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm uppercase tracking-wider mb-4">
                  {project.category}
                </p>
                <div className="flex items-center gap-2 text-white font-semibold">
                  View Project
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate('/portfolio')}
            className="btn-premium bg-navy-900 text-white group"
          >
            View Full Portfolio
            <ArrowRight className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, ExternalLink } from 'lucide-react';
import { navigate } from '../../utils/router';

export default function PortfolioTeaser() {
  const projects = [
    {
      image: 'https://images.pexels.com/photos/3616764/pexels-photo-3616764.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Fleet Lettering',
      category: 'Vehicles'
    },
    {
      image: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Yard Signs',
      category: 'Real Estate'
    },
    {
      image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Storefront Graphics',
      category: 'Business'
    },
    {
      image: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Event Banners',
      category: 'Events'
    },
    {
      image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Trade Show Displays',
      category: 'Marketing'
    },
    {
      image: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Van Wrap',
      category: 'Vehicles'
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Work
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Real projects from real businesses. See what we can do for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="scroll-reveal group relative overflow-hidden rounded-xl cursor-pointer"
              onClick={() => navigate('/portfolio')}
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-red-500/20 backdrop-blur-sm text-red-300 text-xs font-semibold rounded-full mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold flex items-center justify-between">
                  <span>{project.title}</span>
                  <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

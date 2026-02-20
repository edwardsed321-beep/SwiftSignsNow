import { ArrowRight } from 'lucide-react';
import { navigate } from '../../utils/router';

export function FinalCTAPremium() {
  return (
    <section className="py-32 bg-navy-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-electric-500 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-accent-500 to-transparent" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-white mb-8">
          Ready to Make<br />an Impact?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Get a custom quote in minutes. Professional execution guaranteed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => navigate('/quote')}
            className="btn-premium bg-electric-500 text-white btn-glow text-lg group"
          >
            Get Your Free Quote
            <ArrowRight className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => navigate('/contact')}
            className="btn-premium bg-transparent text-white border-2 border-white/30 hover:border-white/60 text-lg"
          >
            Talk to Our Team
          </button>
        </div>
      </div>
    </section>
  );
}

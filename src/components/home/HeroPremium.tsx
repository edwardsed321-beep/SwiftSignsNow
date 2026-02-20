import { useEffect, useState } from 'react';
import { navigate } from '../../utils/router';
import { ArrowRight } from 'lucide-react';

export function HeroPremium() {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setParallaxY(scrolled * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950" />

      <div className="absolute top-1/4 right-0 w-1/2 h-px bg-gradient-to-l from-electric-500/50 to-transparent" />
      <div className="absolute bottom-1/3 left-0 w-1/3 h-px bg-gradient-to-r from-accent-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="space-y-8 fade-in-up">
          <h1 className="text-white text-shadow-lg">
            HIGH-IMPACT SIGNS.<br />
            DONE FAST.
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Premium visual branding for businesses that demand excellence.
            <br />Professional execution. Rapid turnaround.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button
              onClick={() => navigate('/quote')}
              className="btn-premium bg-electric-500 text-white btn-glow group"
            >
              Get Your Quote
              <ArrowRight className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => navigate('/portfolio')}
              className="btn-premium bg-transparent text-white border-2 border-white/30 hover:border-white/60"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate('/quote')}
        className="fixed bottom-8 right-8 z-50 bg-accent-500 text-white px-6 py-3 rounded-full shadow-2xl hover:shadow-accent-500/50 transition-all duration-300 hover:scale-105 font-semibold flex items-center gap-2 group"
      >
        Get a Quote
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

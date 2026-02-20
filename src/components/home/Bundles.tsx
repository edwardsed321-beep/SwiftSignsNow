import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { navigate } from '../../utils/router';

export default function Bundles() {
  const bundles = [
    {
      title: 'Contractor Starter Pack',
      description: 'Everything you need to start branding your business',
      items: [
        '2 vinyl banners (3x6ft)',
        '10 yard signs (18x24")',
        '2 vehicle magnets (12x24")'
      ],
      popular: true
    },
    {
      title: 'Realtor Pack',
      description: 'Complete open house and directional signage',
      items: [
        '5 open house signs',
        '10 directional arrows',
        '2 hanging signs',
        'Stake set included'
      ],
      popular: false
    },
    {
      title: 'New Business Launch',
      description: 'Make a strong first impression',
      items: [
        'Window decal package',
        '1 outdoor banner (4x8ft)',
        'A-frame sidewalk insert',
        'Business cards (500)'
      ],
      popular: true
    },
    {
      title: 'Fleet Pack',
      description: 'Consistent branding across your vehicles',
      items: [
        'Vehicle lettering for 2-5 vehicles',
        'Design assistance included',
        'Professional installation available'
      ],
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Swift Signs Deals</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Ready-to-Go Packages
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Pre-built bundles that make ordering simple. Perfect for getting started fast.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bundles.map((bundle, index) => (
            <div
              key={index}
              className={`scroll-reveal relative bg-white rounded-2xl p-6 border-2 hover:shadow-2xl transition-all duration-300 ${
                bundle.popular
                  ? 'border-red-500 shadow-lg'
                  : 'border-slate-200'
              }`}
            >
              {bundle.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-block bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                    POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {bundle.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {bundle.description}
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                {bundle.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/quote')}
                className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 ${
                  bundle.popular
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white hover:shadow-lg'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                <span>Start Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 scroll-reveal">
          <p className="text-slate-600 mb-4">
            Need something custom? We can build a package specific to your needs.
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="text-red-600 font-semibold hover:text-red-700 transition-colors inline-flex items-center space-x-2"
          >
            <span>Contact us for custom packages</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

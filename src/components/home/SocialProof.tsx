import { Star } from 'lucide-react';

export default function SocialProof() {
  const clients = [
    'Contractors',
    'Realtors',
    'Restaurants',
    'Events',
    'Campaigns',
    'Fleets',
    'Retail Stores',
    'Service Companies'
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-slate-600 font-semibold mb-2">Trusted by local businesses</p>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-slate-900 font-bold">4.9/5</span>
              <span className="text-slate-600">from 120+ local businesses</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex -space-x-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-orange-500 border-2 border-white flex items-center justify-center text-white font-bold text-sm"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-slate-600 font-medium">200+ projects completed</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="marquee-container">
          <div className="marquee-content">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="inline-flex items-center px-8 py-4 mx-4 bg-slate-50 rounded-xl border border-slate-200"
              >
                <span className="text-lg font-semibold text-slate-700">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

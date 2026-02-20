import { ArrowRight, CheckCircle } from 'lucide-react';
import { navigate } from '../utils/router';

export default function Order() {
  const products = [
    {
      name: 'Banners',
      presets: [
        { size: '2x4 ft', price: 'Request Quote' },
        { size: '3x6 ft', price: 'Request Quote' },
        { size: '4x8 ft', price: 'Request Quote' }
      ],
      popular: true
    },
    {
      name: 'Yard Signs',
      presets: [
        { size: '18x24" (10 pack)', price: 'Request Quote' },
        { size: '18x24" (25 pack)', price: 'Request Quote' },
        { size: '24x18" (10 pack)', price: 'Request Quote' }
      ],
      popular: true
    },
    {
      name: 'Window Graphics',
      presets: [
        { size: 'Custom size', price: 'Request Quote' },
        { size: 'Full window coverage', price: 'Request Quote' }
      ],
      popular: true
    },
    {
      name: 'Stickers',
      presets: [
        { size: '2" circles (100)', price: 'Request Quote' },
        { size: '3" circles (100)', price: 'Request Quote' },
        { size: 'Custom shape (100)', price: 'Request Quote' }
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Order Online
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Quick ordering for popular products. Select a preset, upload your artwork,
              and we'll send you a quote with payment link.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="scroll-reveal bg-white rounded-2xl border-2 border-slate-200 overflow-hidden hover:border-red-500 hover:shadow-xl transition-all"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold text-slate-900">{product.name}</h2>
                    {product.popular && (
                      <span className="px-3 py-1 bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-bold rounded-full">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <div className="space-y-4 mb-8">
                    {product.presets.map((preset, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <span className="font-semibold text-slate-900">{preset.size}</span>
                        <span className="text-red-600 font-semibold">{preset.price}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate('/quote')}
                    className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-4 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Start Order</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-slate-600">
              More ways to work with Swift Signs Graphics
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-slate-50 to-red-50 rounded-2xl p-8 border-2 border-red-200">
              <div className="inline-flex p-3 bg-red-600 text-white rounded-lg mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Pay Invoice Online
              </h3>
              <p className="text-slate-600 mb-6">
                Already have a quote? Pay your invoice securely online with credit card or PayPal.
              </p>
              <button
                onClick={() => navigate('/contact')}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all"
              >
                Pay Invoice
              </button>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-red-50 rounded-2xl p-8 border-2 border-red-200">
              <div className="inline-flex p-3 bg-green-600 text-white rounded-lg mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Approve Proof
              </h3>
              <p className="text-slate-600 mb-6">
                Review and approve your proof online. Once approved, we move to production immediately.
              </p>
              <button
                onClick={() => navigate('/contact')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
              >
                Approve Proof
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Reorder Made Easy
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Need the same thing again? Just let us know and we'll rush your reorder.
            Many customers set up recurring monthly orders.
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
          >
            <span>Contact for Reorder</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}

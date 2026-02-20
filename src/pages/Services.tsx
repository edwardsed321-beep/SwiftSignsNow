import { ArrowRight, Check } from 'lucide-react';
import { navigate } from '../utils/router';
import { products, materialComparison } from '../data/content';

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              We specialize in no-permit, no-electrical signage and graphics. Fast production,
              professional results, and materials built to last.
            </p>
            <button
              onClick={() => navigate('/quote')}
              className="inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
            >
              <span>Get Instant Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="scroll-reveal bg-white rounded-2xl border-2 border-slate-200 overflow-hidden hover:border-red-500 hover:shadow-xl transition-all"
              >
                <div className="grid lg:grid-cols-3 gap-8 p-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full mb-3">
                        {product.category}
                      </span>
                      <h2 className="text-3xl font-bold text-slate-900 mb-3">
                        {product.name}
                      </h2>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        Available Sizes
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium text-sm"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        Material Options
                      </h3>
                      <div className="space-y-2">
                        {product.materials.map((material, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <Check className="w-5 h-5 text-green-500" />
                            <span className="text-slate-700">{material}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        Perfect For
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.useCases.map((useCase, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gradient-to-br from-red-50 to-orange-50 text-red-700 rounded-full text-sm font-medium border border-red-200"
                          >
                            {useCase}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-slate-50 to-red-50 rounded-xl p-6 border-2 border-slate-200">
                      <p className="text-sm font-semibold text-slate-600 mb-2">
                        Typical Turnaround
                      </p>
                      <p className="text-2xl font-bold text-slate-900 mb-4">
                        {product.typicalTurnaround}
                      </p>
                      <button
                        onClick={() => navigate('/quote')}
                        className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                      >
                        Get Quote
                      </button>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => navigate('/contact')}
                        className="w-full bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold border-2 border-slate-200 hover:border-slate-300 hover:shadow transition-all"
                      >
                        Need Design Help?
                      </button>
                      <button
                        onClick={() => navigate('/contact')}
                        className="w-full bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold border-2 border-slate-200 hover:border-slate-300 hover:shadow transition-all"
                      >
                        Upload Files
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Material Comparison
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Choose the right material for your project. All materials are weather-tested and built to last.
            </p>
          </div>

          <div className="overflow-x-auto scroll-reveal">
            <table className="w-full bg-white rounded-xl border-2 border-slate-200 overflow-hidden">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">Material</th>
                  <th className="px-6 py-4 text-left font-bold">Options</th>
                  <th className="px-6 py-4 text-left font-bold">Durability</th>
                  <th className="px-6 py-4 text-left font-bold">Best For</th>
                  <th className="px-6 py-4 text-left font-bold">Finishing</th>
                </tr>
              </thead>
              <tbody>
                {materialComparison.map((item, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                    } hover:bg-red-50 transition-colors`}
                  >
                    <td className="px-6 py-4 font-bold text-slate-900">{item.material}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {Array.isArray(item.weights) ? item.weights.join(', ') : item.weights}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{item.durability}</td>
                    <td className="px-6 py-4 text-slate-700">{item.bestFor}</td>
                    <td className="px-6 py-4 text-slate-700">{item.finishing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 text-center scroll-reveal">
            <div className="inline-block bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-200">
              <p className="text-slate-700 text-lg mb-4">
                Not sure which material is right for your project?
              </p>
              <button
                onClick={() => navigate('/contact')}
                className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                Ask Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

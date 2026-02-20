import { ArrowRight, Phone, Upload } from 'lucide-react';
import { navigate } from '../../utils/router';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="absolute top-20 right-10 w-96 h-96 bg-red-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center scroll-reveal">
          <div className="inline-block mb-6">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-red-400 to-orange-300 border-4 border-slate-900 flex items-center justify-center text-white font-bold"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Ready to look legit
            <br />
            <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">
              by next week?
            </span>
          </h2>

          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Get a quote in minutes. Approve your proof. Pick up or get it delivered.
            It's that simple.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              onClick={() => navigate('/quote')}
              className="group bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center space-x-2"
            >
              <span>Get Instant Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="tel:555-123-4567"
              className="flex items-center space-x-3 bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>(555) 123-4567</span>
            </a>
          </div>

          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center space-x-2 text-red-300 hover:text-white transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span className="font-semibold">Or upload your files now</span>
          </button>
        </div>
      </div>
    </section>
  );
}

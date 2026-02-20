import { ArrowRight } from 'lucide-react';
import { navigate } from '../utils/router';

export default function PayInvoiceCTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 border-y border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Need to pay an invoice?
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          Pay your deposit or invoice online in under a minute.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <button
            onClick={() => navigate('/pay')}
            className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
          >
            <span>Pay Invoice</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold border-2 border-slate-300 hover:border-slate-400 hover:shadow-lg transition-all"
          >
            <span>Contact Us</span>
          </button>
        </div>
        <p className="text-sm text-slate-500">
          Please include your Invoice # or Business Name in payment notes.
        </p>
      </div>
    </section>
  );
}

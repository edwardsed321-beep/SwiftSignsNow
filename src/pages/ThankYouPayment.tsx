import { CheckCircle, Home, Upload, MessageCircle } from 'lucide-react';
import { navigate } from '../utils/router';

export default function ThankYouPayment() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 text-white mb-6">
            <CheckCircle className="w-12 h-12" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Payment Submitted — Thank You!
          </h1>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
            <p className="text-lg text-blue-900 leading-relaxed">
              If you included your <strong>Invoice #</strong> in the notes, you're all set. If not, please contact us so we can match your payment quickly.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-bold text-slate-900">
              What happens next?
            </h2>
            <ul className="text-left text-slate-700 space-y-2 max-w-lg mx-auto">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>We'll confirm receipt of your payment within 1 business hour.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>If artwork approval is needed, we'll send you a proof.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Production begins immediately after approval.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <button
              onClick={() => navigate('/quote')}
              className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold border-2 border-slate-300 hover:border-slate-400 hover:shadow-lg transition-all"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Artwork</span>
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold border-2 border-slate-300 hover:border-slate-400 hover:shadow-lg transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

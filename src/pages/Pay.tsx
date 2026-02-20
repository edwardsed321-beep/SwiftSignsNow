import { useState } from 'react';
import { CreditCard, AlertCircle, Phone, Mail, Upload, CheckCircle } from 'lucide-react';
import { paymentConfig } from '../data/paymentConfig';

export default function Pay() {
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    businessName: '',
    projectType: '',
    amount: '',
    email: '',
    notes: ''
  });
  const [showOptions, setShowOptions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOptions(true);
    document.getElementById('payment-options')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const paymentMethods = [
    {
      id: 'square',
      title: 'Pay by Card (Square)',
      description: 'Credit/debit, Apple Pay, Google Pay.',
      link: paymentConfig.square,
      recommended: true,
      icon: CreditCard,
      color: 'from-blue-600 to-blue-700'
    },
    {
      id: 'paypal',
      title: 'Pay with PayPal',
      description: 'PayPal balance or card.',
      link: paymentConfig.paypal,
      recommended: false,
      icon: CreditCard,
      color: 'from-indigo-600 to-indigo-700'
    },
    {
      id: 'venmo',
      title: 'Pay with Venmo',
      description: 'Fast mobile payments.',
      handle: paymentConfig.venmoHandle,
      link: paymentConfig.venmo,
      recommended: false,
      icon: CreditCard,
      color: 'from-cyan-600 to-cyan-700'
    },
    {
      id: 'cashapp',
      title: 'Pay with Cash App',
      description: 'Quick deposit payments.',
      tag: paymentConfig.cashappTag,
      link: paymentConfig.cashapp,
      recommended: false,
      icon: CreditCard,
      color: 'from-green-600 to-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Pay Your Invoice or Submit a Deposit
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            To begin production, submit your deposit or full payment using one of the secure options below.
          </p>
        </div>
      </section>

      <section className="py-8 bg-amber-50 border-b-4 border-amber-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start space-x-4">
            <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">
                Important Notice
              </h3>
              <p className="text-amber-800">
                Please include your <strong>Invoice #</strong> (or Business Name + Project Type) in the payment notes so we can match it immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Payment Information (Optional)
            </h2>
            <p className="text-slate-600 mb-6">
              Help us track your payment faster by providing these details. This information is not required but highly recommended.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="invoiceNumber" className="block text-sm font-semibold text-slate-700 mb-2">
                    Invoice #
                  </label>
                  <input
                    type="text"
                    id="invoiceNumber"
                    name="invoiceNumber"
                    value={formData.invoiceNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="INV-12345"
                  />
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-sm font-semibold text-slate-700 mb-2">
                    Business / Name
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="Your Business Name"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="banner">Banner</option>
                    <option value="yard-signs">Yard Signs</option>
                    <option value="window">Window/Wall Graphics</option>
                    <option value="stickers">Stickers</option>
                    <option value="building">Building Signage</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="amount" className="block text-sm font-semibold text-slate-700 mb-2">
                    Amount (Optional)
                  </label>
                  <input
                    type="text"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="$0.00"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="notes" className="block text-sm font-semibold text-slate-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors resize-none"
                    placeholder="Any additional information..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
              >
                Continue to Payment Options
              </button>
            </form>
          </div>

          <div id="payment-options" className="scroll-mt-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Choose Your Payment Method
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {paymentMethods.map((method) => (
                <a
                  key={method.id}
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-slate-200 hover:border-red-500 hover:-translate-y-1"
                >
                  {method.recommended && (
                    <div className="absolute -top-3 right-6">
                      <span className="inline-flex items-center space-x-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                        <CheckCircle className="w-3 h-3" />
                        <span>Recommended</span>
                      </span>
                    </div>
                  )}

                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <method.icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {method.title}
                  </h3>

                  <p className="text-slate-600 mb-4">
                    {method.description}
                  </p>

                  {method.handle && (
                    <p className="text-sm font-mono font-semibold text-slate-700 mb-4">
                      {method.handle}
                    </p>
                  )}

                  {method.tag && (
                    <p className="text-sm font-mono font-semibold text-slate-700 mb-4">
                      {method.tag}
                    </p>
                  )}

                  <div className="inline-flex items-center text-red-600 font-bold group-hover:text-red-700">
                    <span>Pay with {method.title.split(' ')[2] || method.title.split(' ')[0]}</span>
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-slate-100 rounded-2xl p-8 mb-12">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Payment Notes
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Deposits secure your production spot.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Production begins after payment + proof approval (if required).</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Rush orders require full payment.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-red-900 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">
                Need Help?
              </h3>
              <p className="text-slate-300 mb-6">
                Questions? Call/Text: <span className="font-bold">{paymentConfig.phone}</span> • Email: <span className="font-bold">{paymentConfig.email}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${paymentConfig.phone}`}
                  className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`mailto:${paymentConfig.email}`}
                  className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email Us</span>
                </a>
                <a
                  href="/quote"
                  className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all border-2 border-white"
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload Artwork</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

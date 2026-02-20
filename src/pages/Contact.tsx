import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, Upload } from 'lucide-react';
import { supabase } from '../utils/supabase';
import PayInvoiceCTA from '../components/PayInvoiceCTA';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('contacts').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        }
      ]);

      if (error) throw error;

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Questions? Ready to start a project? We're here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border-2 border-slate-200 p-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Send us a message
                </h2>

                {isSuccess && (
                  <div className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-xl flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <p className="text-green-700 font-semibold">
                      Message sent successfully! We'll get back to you soon.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-slate-200">
                  <div className="flex items-center space-x-3 text-slate-600">
                    <Upload className="w-5 h-5" />
                    <p className="text-sm">
                      Need to upload files? Mention it in your message and we'll send you a secure upload link.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border-2 border-slate-200 p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Phone</h3>
                    <a
                      href="tel:555-123-4567"
                      className="text-red-600 hover:text-red-700 font-semibold"
                    >
                      (555) 123-4567
                    </a>
                    <p className="text-slate-600 text-sm mt-1">Mon-Fri 8am-6pm</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-slate-200 p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <Mail className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                    <a
                      href="mailto:info@swiftsigns.com"
                      className="text-red-600 hover:text-red-700 font-semibold break-words"
                    >
                      info@swiftsigns.com
                    </a>
                    <p className="text-slate-600 text-sm mt-1">We reply within 2 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-slate-200 p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Location</h3>
                    <p className="text-slate-700">
                      123 Commerce Drive<br />
                      Your City, ST 12345
                    </p>
                    <p className="text-slate-600 text-sm mt-1">Pickup available</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-slate-200 p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Hours</h3>
                    <div className="text-slate-700 space-y-1">
                      <p>Mon-Fri: 8am - 6pm</p>
                      <p>Saturday: 9am - 2pm</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-red-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Service Area</h3>
                <p className="text-slate-300 text-sm">
                  We serve the greater metro area with local pickup and delivery.
                  Shipping available nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PayInvoiceCTA />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-100 rounded-3xl p-4 aspect-video">
            <div className="w-full h-full bg-slate-200 rounded-2xl flex items-center justify-center">
              <p className="text-slate-500 font-semibold">Map Placeholder</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

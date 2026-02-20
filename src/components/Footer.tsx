import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Upload, CheckCircle, CreditCard } from 'lucide-react';
import { navigate } from '../utils/router';
import { supabase } from '../utils/supabase';
import { Logo } from './Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await supabase.from('newsletter_signups').insert([{ email }]);
      setIsSuccess(true);
      setEmail('');
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error('Newsletter signup error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <Logo className="h-10 w-auto" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium visual branding for businesses that demand excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-electric-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-electric-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-electric-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/services')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/portfolio')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/quote')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  Get Quote
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/about')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/policies')} className="text-gray-400 hover:text-white underline-animate transition-colors">
                  Policies
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-electric-500 mt-0.5" />
                <div>
                  <a href="tel:555-123-4567" className="text-gray-400 hover:text-white transition-colors">
                    (555) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-electric-500 mt-0.5" />
                <div>
                  <a href="mailto:info@swiftsigns.com" className="text-gray-400 hover:text-white transition-colors">
                    info@swiftsigns.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-electric-500 mt-0.5" />
                <div className="text-gray-400">
                  123 Commerce Drive<br />
                  Your City, ST 12345
                </div>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-gray-400 text-sm font-semibold mb-1">Business Hours</p>
              <p className="text-gray-400 text-sm">Mon-Fri: 8am - 6pm</p>
              <p className="text-gray-400 text-sm">Sat: 9am - 2pm</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Stay Updated</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Exclusive updates and special offers.
            </p>
            <form onSubmit={handleNewsletterSignup} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-sm bg-navy-900 border border-navy-800 text-white placeholder-gray-500 focus:outline-none focus:border-electric-500 transition-colors"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-electric-500 text-white px-4 py-3 rounded-sm font-semibold hover:bg-electric-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSuccess ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <span>{isSubmitting ? 'Subscribing...' : 'Subscribe'}</span>
                )}
              </button>
            </form>
            <button
              onClick={() => navigate('/contact')}
              className="mt-4 w-full flex items-center justify-center space-x-2 text-gray-400 hover:text-white transition-colors border border-navy-800 hover:border-navy-700 px-4 py-3 rounded-sm"
            >
              <Upload className="w-4 h-4" />
              <span className="text-sm">Upload Files</span>
            </button>
          </div>
        </div>

        <div className="border-t border-navy-900 pt-12 pb-8">
          <div className="bg-navy-900/50 rounded-sm p-8 border border-navy-800">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                  <CreditCard className="w-5 h-5 text-electric-500" />
                  <h3 className="font-bold text-lg">Pay Invoice</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Square • PayPal • Venmo • Cash App
                </p>
              </div>
              <button
                onClick={() => navigate('/pay')}
                className="btn-premium bg-electric-500 text-white btn-glow"
              >
                Pay Online
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-900 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            &copy; 2024 Swift Signs Graphics. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <button onClick={() => navigate('/policies')} className="text-gray-400 hover:text-white underline-animate transition-colors">
              Privacy
            </button>
            <button onClick={() => navigate('/policies')} className="text-gray-400 hover:text-white underline-animate transition-colors">
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

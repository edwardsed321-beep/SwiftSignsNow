import { Zap, Award, Users, ArrowRight } from 'lucide-react';
import { navigate } from '../utils/router';

export default function About() {
  const values = [
    {
      icon: Zap,
      title: 'Speed',
      description: 'We know your time matters. Fast turnarounds without compromising quality.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Premium materials and professional production. Your brand deserves the best.'
    },
    {
      icon: Users,
      title: 'Service',
      description: 'Clear communication, honest timelines, and support from quote to install.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Swift Signs Graphics
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              We're a local sign and print shop specializing in fast, high-quality
              signage that doesn't require permits or electricians. Just clean branding
              that gets you noticed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Why Swift Signs?
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  We started Swift Signs Graphics because we saw too many businesses waiting weeks
                  for basic signage. Whether it's banners for a grand opening, yard signs for
                  a campaign, or window graphics for a new storefront, timing matters.
                </p>
                <p>
                  Our focus is simple: high-quality signs and graphics that ship fast. We work
                  with contractors, realtors, restaurants, event companies, and anyone who needs
                  professional signage without the hassle of permits and electrical work.
                </p>
                <p>
                  Most orders ship within 2-3 business days. We offer rush options when you're
                  in a pinch. And if you need design help, we've got you covered from concept
                  to installation.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-orange-500 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Swift Signs Graphics shop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              What drives us every day
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="scroll-reveal bg-white rounded-2xl p-8 border-2 border-slate-200 text-center hover:border-red-500 hover:shadow-xl transition-all"
              >
                <div className="inline-flex p-4 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 to-red-900 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">
              Partner with us for ongoing print needs
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Many of our customers set up recurring monthly orders. Volume discounts available
              for ongoing partnerships.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            By the Numbers
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-slate-200">
              <div className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent mb-2">
                200+
              </div>
              <p className="text-slate-600 font-semibold">Projects Completed</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border-2 border-slate-200">
              <div className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent mb-2">
                2-3
              </div>
              <p className="text-slate-600 font-semibold">Days Average Turnaround</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border-2 border-slate-200">
              <div className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent mb-2">
                4.9
              </div>
              <p className="text-slate-600 font-semibold">Star Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

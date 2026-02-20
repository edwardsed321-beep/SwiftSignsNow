import { FileText, Clock, Image, RefreshCw, Wrench } from 'lucide-react';

export default function Policies() {
  const policies = [
    {
      icon: Image,
      title: 'Artwork Requirements',
      content: [
        'Vector files preferred (AI, EPS, PDF)',
        'High-resolution images accepted (300dpi minimum)',
        'We can work with logos, photos, and rough sketches',
        'Design services available if you need help',
        'All artwork reviewed before production'
      ]
    },
    {
      icon: Clock,
      title: 'Turnaround Times',
      content: [
        'Standard: 2-5 business days depending on product',
        'Rush options available on select items',
        'Turnaround begins after artwork approval',
        'We provide clear timelines with every quote',
        'Holiday and high-volume periods may extend times'
      ]
    },
    {
      icon: FileText,
      title: 'Proof Approval',
      content: [
        'We send a digital proof for every order',
        'Production begins only after you approve',
        'Changes after approval may incur reprint fees',
        'Approval confirms size, colors, and content',
        'We recommend thorough review before approving'
      ]
    },
    {
      icon: RefreshCw,
      title: 'Refunds & Reprints',
      content: [
        'Printing errors on our end: free reprint',
        'Quality issues: we make it right at no charge',
        'Changes after approval: reprint fees apply',
        'Customer error (wrong size, typo): reprint fees apply',
        'We stand behind our work and quality'
      ]
    },
    {
      icon: Wrench,
      title: 'Installation & Outsourcing',
      content: [
        'We install vehicle graphics and select signage',
        'Most products are DIY-friendly',
        'Installation priced separately when needed',
        'Permitted/electrical signs: we coordinate outsourced partners',
        'We focus on no-permit, no-electrical signage'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Policies & Guidelines
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Clear expectations for artwork, turnaround, approvals, and quality guarantee
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {policies.map((policy, index) => (
              <div
                key={index}
                className="scroll-reveal bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-red-500 hover:shadow-xl transition-all"
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="p-4 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl">
                      <policy.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">{policy.title}</h2>
                    <ul className="space-y-3">
                      {policy.content.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-700 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-200">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Commitment to Quality
            </h2>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              <p>
                Every project goes through quality checks before it leaves our shop. We use
                professional-grade materials and equipment to ensure your signage looks great
                and lasts.
              </p>
              <p>
                If something isn't right due to our error, we'll reprint it at no charge.
                If you need changes after approving your proof, we'll work with you to make
                it right with clear pricing.
              </p>
              <p>
                We're a local business that depends on repeat customers and referrals.
                Your satisfaction matters to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Questions about our policies?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            We're happy to clarify anything before you place your order
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:555-123-4567"
              className="inline-flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-bold transition-all"
            >
              <span>Call Us</span>
            </a>
            <a
              href="mailto:info@swiftsigns.com"
              className="inline-flex items-center justify-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
            >
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

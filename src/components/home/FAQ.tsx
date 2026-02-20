import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { navigate } from '../../utils/router';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What are your typical turnaround times?',
      answer: 'Standard turnaround is 2-5 business days depending on the product. We offer rush options (same-day and next-day) on select items for an additional fee.'
    },
    {
      question: 'Do I need to have artwork ready?',
      answer: 'Not necessarily! If you have print-ready artwork, great. If not, we offer design services to help bring your vision to life.'
    },
    {
      question: 'Do you install vehicle graphics?',
      answer: 'Yes! We offer professional installation for vehicle lettering and graphics. Installation is priced separately and scheduled after your graphics are ready.'
    },
    {
      question: 'How durable are outdoor signs?',
      answer: 'Our outdoor products use weather-resistant materials. Banners typically last 1-3 years outdoors, yard signs 6-12 months, and vehicle graphics 5-7 years.'
    },
    {
      question: 'Do you offer bulk or fleet discounts?',
      answer: 'Yes! We offer volume discounts on bulk orders and fleet graphics. Contact us with your quantity and details for a custom quote.'
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Common Questions
          </h2>
          <p className="text-xl text-slate-600">
            Quick answers to questions you might have
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="scroll-reveal bg-white rounded-xl border-2 border-slate-200 overflow-hidden hover:border-red-500 transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-red-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center scroll-reveal">
          <p className="text-slate-600 mb-4">Have more questions?</p>
          <button
            onClick={() => navigate('/faq')}
            className="inline-flex items-center space-x-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
          >
            <span>View all FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

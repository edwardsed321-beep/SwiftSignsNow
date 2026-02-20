import { MessageSquare, FileCheck, Package } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Tell us what you need',
      description: 'Choose your product, size, and quantity. Upload artwork or request design help.',
      step: '01'
    },
    {
      icon: FileCheck,
      title: 'Upload & approve proof',
      description: 'We send you a proof fast. Approve it and we move to production immediately.',
      step: '02'
    },
    {
      icon: Package,
      title: 'Print + pickup/delivery',
      description: 'Clear turnaround times. Choose local pickup or delivery to your location.',
      step: '03'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Simple, transparent process from quote to delivery
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-green-500 -translate-y-1/2 max-w-4xl mx-auto"></div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="scroll-reveal text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <div className="absolute -top-4 -right-4 text-6xl font-bold text-slate-100">
                    {step.step}
                  </div>
                  <div className="relative bg-white p-6 rounded-2xl shadow-lg border-4 border-slate-100">
                    <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-red-600 to-orange-500">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center scroll-reveal">
          <div className="inline-block bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-100">
            <p className="text-slate-700 text-lg font-semibold mb-2">
              Average turnaround time
            </p>
            <p className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
              2-3 Days
            </p>
            <p className="text-slate-600 mt-2">Rush options available</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Zap, MousePointer, Package } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Same-day and next-day options on select items. Most orders ship within 2-3 business days.',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: MousePointer,
      title: 'Easy Ordering',
      description: 'Upload artwork, approve proof, pay online. Simple process from quote to delivery.',
      gradient: 'from-red-500 to-orange-400'
    },
    {
      icon: Package,
      title: 'Install-Friendly',
      description: 'Most products don\'t require permits or electricians. DIY-friendly or pro install available.',
      gradient: 'from-green-500 to-emerald-400'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="scroll-reveal group relative bg-white rounded-2xl p-8 border-2 border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
              <div className="relative">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

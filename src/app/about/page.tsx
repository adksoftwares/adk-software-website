import { Target, Lightbulb, Zap, Shield } from 'lucide-react';

export const metadata = {
  title: 'About Company',
  description:
    'About AK Software Solutions and founder Sriskandarajah Arikarran — building practical software systems in Batticaloa, Sri Lanka.',
};

const principles = [
  {
    icon: Target,
    title: 'Practical Output',
    desc: 'We write software to solve real operational bottlenecks, not merely to look decorative.',
  },
  {
    icon: Lightbulb,
    title: 'Analytical Thinking',
    desc: 'We map out business rules, edge cases, and data integrity constraints before writing code.',
  },
  {
    icon: Zap,
    title: 'Everyday Performance',
    desc: 'Software must feel fast and stay dependable on real retail counters and mobile networks.',
  },
  {
    icon: Shield,
    title: 'Transparency & Integrity',
    desc: 'Clear pricing, clean maintainable codebases, and honest communication at every stage.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            About AK Software Solutions
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Built around solving real problems with practical software.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-blue-600 pl-5">
            AK Software Solutions designs and develops business management systems, mobile applications, and digital tools for organizations that need technology that works reliably every day.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 border-t border-slate-200 pt-14 mb-20 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-600 text-base leading-relaxed">
            <h2
              className="text-2xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Our Story
            </h2>
            <p>
              AK Software Solutions is a software engineering company based in Batticaloa, Sri Lanka, focused on building practical, high-performance digital tools for businesses and growing organizations. We specialize in SmartPOS retail systems, native Android applications, full-stack web platforms, and custom workflow automation.
            </p>
            <p>
              From multi-shop inventory and thermal billing terminals to clinic queue orchestration, transport ticketing, and trilingual education platforms, our focus remains consistent: software should simplify daily staff operations and deliver verifiable business value.
            </p>

            <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 mt-6">
              <img
                src="/logo.png?v=3"
                alt="AK Software Solutions Emblem"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <h3
                  className="font-bold text-slate-900 text-base"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  AK Software Solutions
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                  Batticaloa, Sri Lanka &bull; Global Delivery
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-7 shadow-xs">
              <h2
                className="text-lg font-bold text-slate-900 pb-4 mb-6 border-b border-slate-200"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Founder
              </h2>
              <div className="flex gap-5 items-start">
                <div className="w-28 rounded-xl border border-slate-200 overflow-hidden bg-white shrink-0 shadow-xs">
                  <img
                    src="/founder-arikarran.jpg"
                    alt="Sriskandarajah Arikarran"
                    className="w-full h-auto block"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Sriskandarajah Arikarran</h3>
                  <p className="text-sm font-semibold text-blue-600 mb-2">
                    Founder &amp; Software Developer
                  </p>
                  <p className="text-xs font-medium text-slate-600 leading-relaxed">
                    BSc in Biological Science(R)
                    <br />
                    University of Peradeniya
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mt-6 italic border-l-2 border-blue-300 pl-4">
                &ldquo;Founded with a focus on combining analytical thinking, technology, and practical problem-solving to create useful digital solutions for businesses.&rdquo;
              </p>
            </div>
          </div>
        </div>

        <section className="border-t border-slate-200 pt-14">
          <div className="max-w-2xl mb-10">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Engineering Principles
            </h2>
            <p className="text-slate-600">
              How we approach architecture, reliability, and product delivery.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3
                    className="text-base font-bold text-slate-900 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

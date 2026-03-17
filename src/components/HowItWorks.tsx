import { Users, Network, Factory, ArrowRight } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      icon: Users,
      title: 'Suppliers & Farmers',
      description: 'Provide biomass and crop residue stock',
      color: 'bg-green-100 text-green-700',
    },
    {
      icon: Network,
      title: 'Platform & Coordination',
      description: 'We connect supply with verified industry demand',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      icon: Factory,
      title: 'Industries & Buyers',
      description: 'Efficient sourcing and delivery solutions',
      color: 'bg-orange-100 text-orange-700',
    },
  ];

  return (
    <section className="py-20 bg-warm-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            How Universal Biomass Energy Works
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Connecting supply and demand in 3 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {steps.map((step, index) => (
            <div key={index} className="fade-up" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-lg p-8 card-hover text-center">
                  <div
                    className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}
                  >
                    <step.icon size={40} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 text-forest-green z-10">
                    <ArrowRight size={32} strokeWidth={3} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

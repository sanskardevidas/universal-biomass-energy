import { Shield, Sprout, Award, Truck as TruckIcon, Users } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trusted Supply Network',
      description:
        'Verified suppliers and quality-assured biomass materials for your operations',
    },
    {
      icon: Sprout,
      title: 'Sustainable Solutions',
      description:
        'Environmentally responsible practices supporting green energy transition',
    },
    {
      icon: Award,
      title: 'Industry Expertise',
      description:
        'Years of experience in biomass supply chain and energy sectors',
    },
    {
      icon: TruckIcon,
      title: 'Reliable Logistics',
      description:
        'Efficient transportation network ensuring timely delivery across regions',
    },
    {
      icon: Users,
      title: 'Strong Supplier Base',
      description:
        'Extensive network of farmers and suppliers ensuring consistent availability',
    },
  ];

  return (
    <section className="py-20 bg-earthy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            Why Choose Universal Biomass Energy
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted partner in sustainable biomass solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 card-hover fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-burnt-orange to-orange-600 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { ShoppingCart, Truck, Flame, Users } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: ShoppingCart,
      title: 'Biomass Marketplace',
      description:
        'Connect with verified suppliers and buyers in our comprehensive biomass trading platform.',
    },
    {
      icon: Truck,
      title: 'Logistics & Transport',
      description:
        'End-to-end transportation solutions ensuring timely delivery of biomass materials.',
    },
    {
      icon: Flame,
      title: 'Fuel Supply Solutions',
      description:
        'Consistent and reliable biomass fuel supply for industrial energy requirements.',
    },
    {
      icon: Users,
      title: 'Advisory & Consulting',
      description:
        'Expert guidance on biomass sourcing, pricing, and sustainability practices.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-earthy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            End-to-end biomass supply chain solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 card-hover fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-forest-green rounded-lg flex items-center justify-center mb-4">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

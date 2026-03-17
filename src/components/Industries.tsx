import { Zap, Factory, FileText, Flame, Building } from 'lucide-react';

export const Industries = () => {
  const industries = [
    {
      icon: Zap,
      title: 'Bio-CNG Plants',
      description: 'Reliable biomass supply for biogas production facilities',
    },
    {
      icon: Factory,
      title: 'Biomass Power Plants',
      description: 'Consistent fuel supply for renewable energy generation',
    },
    {
      icon: FileText,
      title: 'Paper Mills',
      description: 'Sustainable raw materials for paper manufacturing',
    },
    {
      icon: Flame,
      title: 'Industrial Boilers',
      description: 'High-quality biomass fuel for industrial heating',
    },
    {
      icon: Building,
      title: 'Manufacturing Units',
      description: 'Energy solutions for diverse manufacturing needs',
    },
  ];

  return (
    <section id="industries" className="py-20 bg-warm-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            Industries We Serve
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Powering diverse sectors with sustainable biomass solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 card-hover fade-up flex items-start gap-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-forest-green to-olive-green rounded-lg flex items-center justify-center flex-shrink-0">
                <industry.icon className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {industry.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

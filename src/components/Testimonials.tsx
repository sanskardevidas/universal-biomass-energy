import { Star, Users, Building2, MapPin } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Patil',
      role: 'Operations Manager, Bio-CNG Plant',
      content:
        'Universal Biomass Energy has been our reliable partner for consistent biomass supply. Their logistics network is exceptional.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Procurement Head, Power Plant',
      content:
        'Quality materials, competitive pricing, and professional service. They understand industrial requirements perfectly.',
      rating: 5,
    },
    {
      name: 'Amit Deshmukh',
      role: 'Farmer & Supplier',
      content:
        'Great platform for connecting with industries. Fair pricing and timely payments make it easy to do business.',
      rating: 5,
    },
  ];

  const stats = [
    { icon: Users, value: '500+', label: 'Suppliers' },
    { icon: Building2, value: '100+', label: 'Industries' },
    { icon: MapPin, value: '20+', label: 'Regions' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            See what our partners say about us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-warm-beige rounded-xl shadow-md p-6 card-hover fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-burnt-orange fill-burnt-orange"
                    size={20}
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="border-t border-gray-300 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-forest-green to-deep-blue-green rounded-2xl shadow-2xl p-10 fade-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="text-white">
                <div className="flex justify-center mb-4">
                  <stat.icon size={48} className="text-burnt-orange" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-lg text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { Leaf, Wheat, Sun, Package } from 'lucide-react';

export const Products = () => {
  const products = [
    {
      icon: Wheat,
      title: 'Crop Residue',
      description: 'Agricultural waste materials from harvesting operations',
      image: 'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Sun,
      title: 'Bagasse',
      description: 'Sugarcane fiber residue ideal for energy production',
      image: 'https://images.pexels.com/photos/533982/pexels-photo-533982.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Wheat,
      title: 'Wheat Straw',
      description: 'High-quality wheat residue for biomass applications',
      image: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Leaf,
      title: 'Rice Straw',
      description: 'Abundant rice crop residue for sustainable energy',
      image: 'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Package,
      title: 'Briquettes',
      description: 'Compressed biomass blocks for efficient burning',
      image: 'https://images.pexels.com/photos/1268558/pexels-photo-1268558.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Package,
      title: 'Pellets',
      description: 'Premium biomass pellets for industrial use',
      image: 'https://images.pexels.com/photos/1268558/pexels-photo-1268558.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-4">
            Biomass Products
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            High-quality biomass materials for sustainable energy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden card-hover image-zoom fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-olive-green rounded-lg flex items-center justify-center">
                    <product.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {product.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {product.description}
                </p>
                <button className="text-burnt-orange font-semibold hover:underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

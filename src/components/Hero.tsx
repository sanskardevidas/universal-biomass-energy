import { ArrowRight, CheckCircle } from 'lucide-react';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-green/90 to-deep-blue-green/90 pt-20"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)',
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight fade-up">
          Powering the Future with <br />
          <span className="text-burnt-orange">Biomass Energy</span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-10 max-w-3xl mx-auto fade-up">
          Connecting farmers, suppliers, and industries through a reliable
          biomass ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 fade-up">
          <a
            href="#contact"
            className="px-8 py-4 bg-burnt-orange text-white rounded-lg font-semibold text-lg btn-hover inline-flex items-center justify-center gap-2"
          >
            Get Started
            <ArrowRight size={20} />
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white text-forest-green rounded-lg font-semibold text-lg btn-hover inline-flex items-center justify-center gap-2"
          >
            Explore Services
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 fade-up">
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="text-green-400" size={24} />
            <span className="font-medium">Reliable Supply</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="text-green-400" size={24} />
            <span className="font-medium">Industry Network</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="text-green-400" size={24} />
            <span className="font-medium">Sustainable Energy</span>
          </div>
        </div>

        <div className="mt-16 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-6 max-w-4xl mx-auto fade-up">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green">
              <option>Biomass Type</option>
              <option>Crop Residue</option>
              <option>Bagasse</option>
              <option>Wheat Straw</option>
              <option>Rice Straw</option>
            </select>
            <input
              type="text"
              placeholder="Quantity (Tons)"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green"
            />
            <input
              type="text"
              placeholder="Location"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green"
            />
            <button className="px-6 py-3 bg-burnt-orange text-white rounded-lg font-semibold btn-hover">
              Submit Inquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

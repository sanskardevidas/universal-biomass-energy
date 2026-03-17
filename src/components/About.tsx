import { Leaf, Handshake, Target } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-20 bg-warm-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="fade-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green mb-6">
              About Universal Biomass Energy
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We are dedicated to building a sustainable biomass ecosystem that
              connects farmers, suppliers, and industries. Our platform
              facilitates efficient sourcing, trading, and logistics of biomass
              materials for renewable energy production.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              By bridging the gap between agricultural communities and
              industrial energy needs, we're contributing to India's green
              energy transition while supporting rural livelihoods and
              sustainable practices.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    Sustainability First
                  </h3>
                  <p className="text-gray-600">
                    Promoting renewable energy and reducing agricultural waste
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <Handshake className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    Connecting Communities
                  </h3>
                  <p className="text-gray-600">
                    Linking farmers with industries for mutual benefit
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    Reliable Solutions
                  </h3>
                  <p className="text-gray-600">
                    Consistent supply chain ensuring operational continuity
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-up image-zoom">
            <img
              src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Biomass Energy"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

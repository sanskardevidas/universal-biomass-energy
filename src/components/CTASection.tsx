import { ArrowRight, Phone } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-burnt-orange to-orange-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join the Universal Biomass Energy Network
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Whether you're a supplier, farmer, or industry buyer, we're here to
            connect you with reliable biomass solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-white text-burnt-orange rounded-lg font-semibold text-lg btn-hover inline-flex items-center justify-center gap-2 shadow-lg"
            >
              Get Started
              <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-forest-green text-white rounded-lg font-semibold text-lg btn-hover inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone size={20} />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

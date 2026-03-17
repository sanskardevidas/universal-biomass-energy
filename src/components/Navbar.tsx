import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Marketplace', href: '#products' },
    { label: 'Market Insights', href: '#insights' },
    { label: 'Industries', href: '#industries' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-deep-blue-green shadow-lg' : 'bg-deep-blue-green'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-white text-xl md:text-2xl font-bold">
              Universal Biomass Energy
            </h1>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white hover:text-burnt-orange transition-colors duration-200 relative group font-medium"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-burnt-orange transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg btn-hover font-medium"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-lg btn-hover font-medium"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-deep-blue-green border-t border-white/10">
          <div className="px-4 pt-2 pb-4 space-y-3">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-burnt-orange transition-colors py-2 font-medium"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 space-y-2">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-2 px-4 py-2 bg-green-700 text-white rounded-lg font-medium"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

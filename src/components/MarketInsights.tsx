import { TrendingUp, ArrowRight } from 'lucide-react';

export const MarketInsights = () => {
  const marketData = [
    { district: 'Pune', type: 'Sugarcane', price: '₹1,800' },
    { district: 'Solapur', type: 'Wheat', price: '₹1,700' },
    { district: 'Ahmednagar', type: 'Rice', price: '₹1,800' },
    { district: 'Nashik', type: 'Sugarcane', price: '₹1,750' },
    { district: 'Satara', type: 'Wheat Straw', price: '₹1,650' },
    { district: 'Sangli', type: 'Rice Straw', price: '₹1,720' },
  ];

  return (
    <section id="insights" className="py-20 bg-gradient-to-br from-deep-blue-green to-forest-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="text-burnt-orange" size={40} />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Current Market Insights
            </h2>
          </div>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Latest biomass pricing trends across regions
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden fade-up">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-forest-green text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-lg">
                    District
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-lg">
                    Biomass Type
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-lg">
                    Price per Ton
                  </th>
                </tr>
              </thead>
              <tbody>
                {marketData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 hover:bg-warm-beige transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {item.district}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{item.type}</td>
                    <td className="px-6 py-4 font-bold text-forest-green text-lg">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-warm-beige px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              Last updated: March 17, 2026
            </p>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 bg-burnt-orange text-white rounded-lg font-semibold btn-hover"
            >
              View Full Insights
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

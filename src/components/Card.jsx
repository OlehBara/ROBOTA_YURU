import React from 'react';

function Card({ product, index, isTopChoice }) {
  const getBadgeColor = (badge) => {
    if (badge === "Best Overall") return "bg-red-500";
    if (badge === "Best Value") return "bg-red-500";
    if (badge === "Best Luxury") return "bg-red-500";
    return "bg-red-500";
  };

  return (
    <div className="relative border-2 border-[#d4af37] rounded-lg p-6 bg-white shadow-lg">
      {product.badge && (
        <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 ${getBadgeColor(product.badge)} text-white px-6 py-2 rounded-full text-sm font-semibold shadow-md`}>
          {product.badge}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mt-4">
        {/* Rank Number */}
        <div className="md:col-span-1 text-center">
          <span className="text-5xl md:text-6xl font-bold text-[#d4af37]">{index + 1}</span>
        </div>

        {/* Logo and Image */}
        <div className="md:col-span-3 flex flex-col items-center gap-4">
          <img src={product.logo} alt={product.brand} className="h-12 object-contain" />
          <img src={product.productImage} alt={product.brand} className="w-full max-w-[250px] rounded-lg shadow-md" />
        </div>

        {/* Content */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2 text-red-600 font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            <span className="text-sm">{product.title}</span>
          </div>
          
          <p className="text-gray-700 font-medium">{product.subtitle}</p>
          
          <ul className="space-y-2">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <a href={product.fullReviewUrl} className="inline-flex items-center text-blue-700 font-semibold text-sm hover:underline">
            Full Review
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Score and Button */}
        <div className="md:col-span-3 flex flex-col items-center gap-4">
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-gray-800">{product.score}</div>
            <div className="text-xs text-gray-600 mb-1">Outstanding</div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
          
          <a 
            href={product.priceCheckUrl} 
            className="w-full bg-[#0a1e3d] text-white px-8 py-3 rounded font-semibold text-center hover:bg-[#0d2850] transition-colors flex items-center justify-center gap-2"
          >
            CHECK PRICE
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Card;
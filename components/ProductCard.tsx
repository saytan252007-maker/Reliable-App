
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 70) return 'text-blue-600 bg-blue-50';
    return 'text-orange-600 bg-orange-50';
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col h-full group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getScoreColor(product.reliabilityScore)}`}>
            {product.reliabilityScore}% Reliable
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white rounded-full text-xs font-medium">
            {product.store}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-bold text-gray-900 line-clamp-2 text-lg leading-tight group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <div className="text-right">
            <span className="text-xl font-black text-gray-900">
              {product.currency}{product.price}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-4 text-sm text-gray-600">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? '' : 'text-gray-200'}`}></i>
            ))}
          </div>
          <span className="font-semibold text-gray-900">{product.rating.toFixed(1)}</span>
          <span className="text-gray-400">({product.reviewsCount.toLocaleString()})</span>
        </div>

        <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3 italic">
          "{product.summary}"
        </p>

        <div className="space-y-2 mb-6">
          {product.pros.slice(0, 2).map((pro, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-green-700 bg-green-50/50 p-1.5 rounded-lg border border-green-100">
              <i className="fas fa-check-circle text-[10px]"></i>
              <span>{pro}</span>
            </div>
          ))}
        </div>

        <a 
          href={product.sourceUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full py-3 bg-gray-900 text-white rounded-xl text-center font-bold hover:bg-blue-600 transition-colors mt-auto flex items-center justify-center gap-2"
        >
          View Deal <i className="fas fa-external-link-alt text-xs"></i>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;

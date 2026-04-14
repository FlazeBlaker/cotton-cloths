import { useState } from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index: number;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, index, viewMode = 'grid' }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const fallbackImage = 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=800&fit=crop&crop=center';

  return (
    <div
      className="group relative"
      style={{
        animationDelay: `${index * 100}ms`,
        animationFillMode: 'forwards'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {viewMode === 'grid' ? (
        /* Grid View Layout */
        <div className="flex flex-col">
          {/* Image Container - Minimal Card */}
          <div
            className={`relative overflow-hidden rounded-sm mb-4 transition-all duration-300 ${
              isHovered ? 'shadow-md scale-[1.01]' : 'shadow-sm'
            }`}
          >
            {/* Product Image - Smooth Zoom on Hover */}
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={imageError ? fallbackImage : product.image}
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                  imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                } ${isHovered ? 'scale-110' : 'scale-100'}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                loading="lazy"
              />

              {/* Gradient Overlay on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Bulk Available Badge - Always Visible */}
              <div className="absolute top-3 left-3 z-20">
                <span className="inline-flex items-center px-2.5 py-1 bg-premium-gold text-white text-[10px] font-medium uppercase tracking-wider shadow-sm">
                  Bulk Available
                </span>
              </div>

              {/* Quick View Overlay on Hover */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="transform transition-transform duration-300 scale-90 hover:scale-100">
                  <span className="inline-flex items-center justify-center px-6 py-2.5 bg-white/95 backdrop-blur-sm text-premium-text font-medium text-sm rounded-sm shadow-lg">
                    Quick View
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Info - Clean & Elegant */}
          <div className="flex flex-col px-1">
            {/* Product Name with Hover Effect */}
            <h3
              className={`text-sm md:text-base font-medium text-premium-text mb-1.5 line-clamp-1 leading-tight transition-all duration-300 ${
                isHovered ? 'text-premium-gold translate-x-1' : ''
              }`}
            >
              {product.name}
            </h3>

            {/* MOQ */}
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs text-premium-text-light font-light">
                MOQ: {product.moq || 100} pcs
              </span>
            </div>

            {/* Price on Request */}
            <div className="flex items-baseline gap-2">
              <span
                className={`text-sm font-semibold transition-all duration-300 ${
                  isHovered ? 'text-premium-gold-dark' : 'text-premium-gold'
                }`}
              >
                Price on Request
              </span>
            </div>

            {/* Category Tag - Subtle */}
            {product.category && (
              <div className="mt-2">
                <span className="inline-block px-2 py-0.5 bg-premium-bg-alt text-premium-text-light text-[10px] uppercase tracking-wider transition-colors duration-300">
                  {product.category}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* List View Layout - Horizontal */
        <div className="flex flex-col sm:flex-row bg-white border border-premium-beige/30 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-md">
          {/* Image Container - Fixed width */}
          <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
            <img
              src={imageError ? fallbackImage : product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              } ${isHovered ? 'scale-110' : 'scale-100'}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />

            {/* Gradient Overlay on Hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Bulk Available Badge - Always Visible */}
            <div className="absolute top-3 left-3 z-20">
              <span className="inline-flex items-center px-2.5 py-1 bg-premium-gold text-white text-[10px] font-medium uppercase tracking-wider shadow-sm">
                Bulk Available
              </span>
            </div>

            {/* Quick View Overlay on Hover */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="transform transition-transform duration-300 scale-90 hover:scale-100">
                <span className="inline-flex items-center justify-center px-4 py-2 bg-white/95 backdrop-blur-sm text-premium-text font-medium text-sm rounded-sm shadow-lg">
                  Quick View
                </span>
              </div>
            </div>
          </div>

          {/* Product Info - Horizontal Layout */}
          <div className="flex-1 p-4 md:p-6 flex flex-col justify-between">
            <div>
              {/* Product Name with Hover Effect */}
              <h3
                className={`text-base md:text-lg font-medium text-premium-text mb-2 line-clamp-2 leading-tight transition-all duration-300 ${
                  isHovered ? 'text-premium-gold' : ''
                }`}
              >
                {product.name}
              </h3>

              {/* MOQ */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-premium-text-light font-light">
                  MOQ: {product.moq || 100} pcs
                </span>
              </div>

              {/* Category Tag - Subtle */}
              {product.category && (
                <div className="mb-3">
                  <span className="inline-block px-2 py-0.5 bg-premium-bg-alt text-premium-text-light text-[10px] uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
              )}
            </div>

            {/* Price on Request - Bottom */}
            <div className="flex items-center justify-between">
              <span
                className={`text-base font-semibold transition-all duration-300 ${
                  isHovered ? 'text-premium-gold-dark' : 'text-premium-gold'
                }`}
              >
                Price on Request
              </span>
              <button className="px-4 py-2 bg-premium-gold/10 text-premium-gold text-sm font-medium rounded hover:bg-premium-gold hover:text-white transition-all">
                Enquire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

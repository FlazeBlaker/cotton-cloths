import { useState, useMemo } from 'react';
import { Search, ChevronDown, SlidersHorizontal, Grid, List } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Get unique categories from products
  const productCategories = ['All', ...new Set(products.map(p => p.category))];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar - Clean & Professional */}
      <div className="border-b border-premium-beige/20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Product Count */}
            <p className="text-xs md:text-sm text-premium-text-secondary font-light">
              Showing <span className="font-semibold text-premium-text">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''} for wholesale
            </p>

            {/* Controls */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent border border-premium-beige/50 rounded-lg px-3 py-1.5 md:px-4 md:py-2 pr-8 md:pr-10 focus:outline-none focus:border-premium-gold transition-all text-xs md:text-sm font-medium text-premium-text cursor-pointer hover:border-premium-gold/50"
                >
                  <option value="default">Sort by</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
                <ChevronDown className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 text-premium-text-light pointer-events-none" size={14} />
              </div>

              {/* Filter Button (UI only) */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-1 md:space-x-2 px-3 py-1.5 md:px-4 md:py-2 border border-premium-beige/50 rounded-lg text-xs md:text-sm font-medium text-premium-text hover:border-premium-gold hover:text-premium-gold transition-all"
              >
                <SlidersHorizontal size={16} />
                <span className="hidden sm:inline">Filters</span>
              </button>

              {/* View Mode Toggle */}
              <div className="hidden md:flex items-center bg-premium-bg-alt border border-premium-beige/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-all ${
                    viewMode === 'grid'
                      ? 'bg-premium-gold text-white'
                      : 'text-premium-text-light hover:text-premium-text'
                  }`}
                  aria-label="Grid view"
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-all ${
                    viewMode === 'list'
                      ? 'bg-premium-gold text-white'
                      : 'text-premium-text-light hover:text-premium-text'
                  }`}
                  aria-label="List view"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs - Clean & Centered */}
      <div className="border-b border-premium-beige/20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center space-x-4 md:space-x-8 overflow-x-auto py-3 md:py-4 scrollbar-hide">
            {productCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative whitespace-nowrap text-xs md:text-sm font-medium transition-colors pb-2 ${
                  selectedCategory === category
                    ? 'text-premium-text'
                    : 'text-premium-text-light hover:text-premium-text'
                }`}
              >
                {category}
                {selectedCategory === category && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-premium-gold rounded-full"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Filter Panel */}
      {showFilters && (
        <div className="lg:hidden border-b border-premium-beige/20 bg-premium-bg-alt px-6 py-4">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-premium-text-light" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-premium-beige rounded-lg focus:outline-none focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/10 transition-all font-light text-premium-text placeholder:text-premium-text-light text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Page Header - Wholesale Catalog */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-medium text-premium-text mb-3 tracking-wide">
            Wholesale Catalog
          </h1>
          <p className="text-premium-text-secondary font-light max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            For Bulk Orders Only. Browse our collection and contact us for wholesale pricing and MOQ details.
          </p>
        </div>
      </div>

      {/* Product Grid - Tight Spacing */}
      <div className="max-w-6xl mx-auto px-6 py-6 md:py-8">
        {filteredProducts.length > 0 ? (
          <div className={`grid gap-3 md:gap-4 ${
            viewMode === 'grid'
              ? 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: "easeOut"
                }}
              >
                <ProductCard product={product} index={index} viewMode={viewMode} />
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State - Clean & Simple */
          <div className="text-center py-12 md:py-20">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 md:w-24 md:h-24 bg-premium-bg-alt rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Search size={32} className="text-premium-text-light" />
              </div>
              <h3 className="text-lg md:text-xl font-serif font-light text-premium-text mb-2">
                No products found
              </h3>
              <p className="text-sm md:text-base text-premium-text-secondary mb-4 md:mb-6 font-light">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 md:px-6 md:py-3 btn-secondary"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

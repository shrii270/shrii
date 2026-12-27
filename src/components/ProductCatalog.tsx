import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../data/mockData';
import { Search, Star, ShoppingBag, Eye, Check, Zap } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onAddToCart: (product: Product, size: string, material: string) => void;
  onBuyNow: (product: Product, size: string, material: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedCategory,
  setSelectedCategory,
  onAddToCart,
  onBuyNow,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenQuickView = (p: Product) => {
    setQuickViewProduct(p);
    setSelectedSize(p.sizes[0] || '');
    setSelectedMaterial(p.materials[0] || '');
  };

  return (
    <section className="py-16 px-6 bg-[#f5efe6]/50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e6dcce] pb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#8c6d4f] font-semibold">Ready-to-Buy Catalogue</span>
            <h2 className="text-3xl font-serif font-bold text-[#2c1810] mt-1">Laser Engraved Masterpieces</h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={18} />
            <input
              type="text"
              placeholder="Search products or engraving types..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#e6dcce] rounded-xl text-sm text-[#2c1810] placeholder-[#8c6d4f]/60 focus:outline-none focus:border-[#3a1d13]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${selectedCategory === 'All' ? 'bg-[#3a1d13] text-white' : 'bg-white text-[#5c3a21] border border-[#e6dcce] hover:border-[#3a1d13]'}`}
          >
            All Products ({products.length})
          </button>
          {CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${selectedCategory === cat.name ? 'bg-[#3a1d13] text-white' : 'bg-white text-[#5c3a21] border border-[#e6dcce] hover:border-[#3a1d13]'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#e6dcce]">
            <p className="text-[#5c3a21] font-medium">No products found matching your search criteria.</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#3a1d13] text-white text-xs rounded-lg font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="group bg-white rounded-2xl border border-[#e6dcce] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f5efe6]">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {product.bestseller && (
                      <span className="absolute top-3 left-3 bg-[#d4af37] text-[#2c1810] font-bold text-[10px] px-2.5 py-1 rounded-md shadow">
                        Bestseller
                      </span>
                    )}
                    {product.expressEligible && (
                      <span className="absolute top-3 right-3 bg-[#3a1d13] text-[#f5efe6] font-semibold text-[10px] px-2.5 py-1 rounded-md flex items-center gap-1 shadow">
                        <Zap size={10} className="text-[#d4af37]" />
                        4H Express
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-3">
                    <span className="text-[11px] uppercase tracking-wider text-[#8c6d4f] font-semibold">{product.category}</span>
                    <h3 className="text-base font-serif font-bold text-[#2c1810] group-hover:text-[#3a1d13] transition-colors line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-[#6e5038] line-clamp-2">{product.description}</p>

                    <div className="flex items-center gap-1 text-xs text-[#8c6d4f]">
                      <Star size={14} className="fill-[#d4af37] text-[#d4af37]" />
                      <span className="font-semibold text-[#2c1810]">{product.rating}</span>
                      <span>({product.reviewsCount} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between gap-4 border-t border-[#f5efe6] mt-4">
                  <div>
                    <span className="text-xs text-[#8c6d4f] block">Price</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#2c1810]">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-stone-400 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenQuickView(product)}
                      className="p-2.5 bg-[#f5efe6] hover:bg-[#e6dcce] text-[#3a1d13] rounded-xl transition-colors"
                      title="Quick View"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onAddToCart(product, product.sizes[0], product.materials[0])}
                      className="p-2.5 bg-[#3a1d13] hover:bg-[#2c1810] text-white rounded-xl transition-colors"
                      title="Add to Cart"
                    >
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick View Modal */}
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#e6dcce] animate-in fade-in zoom-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square bg-[#f5efe6] relative">
                  <img 
                    src={quickViewProduct.image} 
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-[#8c6d4f] font-semibold">{quickViewProduct.category}</span>
                      <button 
                        onClick={() => setQuickViewProduct(null)}
                        className="text-stone-400 hover:text-[#2c1810] text-lg font-bold"
                      >
                        ✕
                      </button>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-[#2c1810]">{quickViewProduct.name}</h3>
                    <p className="text-xs text-[#6e5038]">{quickViewProduct.description}</p>

                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="text-xs font-semibold text-[#2c1810] block mb-1">Select Size:</label>
                        <div className="flex flex-wrap gap-2">
                          {quickViewProduct.sizes.map((s, idx) => (
                            <button
                              key={idx}
                              onClick={() => setSelectedSize(s)}
                              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${selectedSize === s ? 'bg-[#3a1d13] text-white' : 'bg-[#f5efe6] text-[#5c3a21] hover:bg-[#e6dcce]'}`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-[#2c1810] block mb-1">Select Material:</label>
                        <div className="flex flex-wrap gap-2">
                          {quickViewProduct.materials.map((m, idx) => (
                            <button
                              key={idx}
                              onClick={() => setSelectedMaterial(m)}
                              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${selectedMaterial === m ? 'bg-[#3a1d13] text-white' : 'bg-[#f5efe6] text-[#5c3a21] hover:bg-[#e6dcce]'}`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#f5efe6]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#8c6d4f]">Total Price</span>
                      <span className="text-2xl font-bold text-[#2c1810]">₹{quickViewProduct.price}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          onAddToCart(quickViewProduct, selectedSize, selectedMaterial);
                          setQuickViewProduct(null);
                        }}
                        className="py-3 bg-[#f5efe6] hover:bg-[#e6dcce] text-[#3a1d13] font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={16} />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => {
                          onBuyNow(quickViewProduct, selectedSize, selectedMaterial);
                          setQuickViewProduct(null);
                        }}
                        className="py-3 bg-[#3a1d13] hover:bg-[#2c1810] text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                      >
                        <Zap size={16} className="text-[#d4af37]" />
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

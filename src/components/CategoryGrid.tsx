import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { Image, Home, Briefcase, Layers, Box, Tag, Shield, ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  setActiveTab: (tab: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  setSelectedCategory,
  setActiveTab,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Image': return <Image className="text-[#3a1d13]" size={24} />;
      case 'Home': return <Home className="text-[#3a1d13]" size={24} />;
      case 'Briefcase': return <Briefcase className="text-[#3a1d13]" size={24} />;
      case 'Layers': return <Layers className="text-[#3a1d13]" size={24} />;
      case 'Box': return <Box className="text-[#3a1d13]" size={24} />;
      case 'Tag': return <Tag className="text-[#3a1d13]" size={24} />;
      case 'Shield': return <Shield className="text-[#3a1d13]" size={24} />;
      default: return <Image className="text-[#3a1d13]" size={24} />;
    }
  };

  return (
    <section className="py-20 px-6 bg-[#fcfbfa]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#8c6d4f] font-semibold">Crafted with Precision</span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#2c1810]">Shop by Engraving Category</h2>
          <p className="text-sm text-[#5c3a21] max-w-xl mx-auto">Explore our specialized ranges of laser-engraved wooden portraits, slate plaques, corporate gifts, and leather accessories.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedCategory(cat.name);
                setActiveTab('shop');
              }}
              className="group bg-white p-6 rounded-2xl border border-[#e6dcce] hover:border-[#3a1d13] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#f5efe6] flex items-center justify-center group-hover:bg-[#3a1d13] group-hover:text-white transition-colors">
                  {getIcon(cat.icon)}
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#2c1810] group-hover:text-[#3a1d13] transition-colors">{cat.name}</h3>
                  <p className="text-xs text-[#6e5038] mt-1 line-clamp-2">{cat.desc}</p>
                </div>
              </div>

              <div className="pt-6 flex items-center gap-1 text-xs font-semibold text-[#3a1d13] group-hover:translate-x-1 transition-transform">
                <span>Browse Category</span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

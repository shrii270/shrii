import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Clock } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  return (
    <section className="relative bg-[#2c1810] text-[#f5efe6] overflow-hidden py-20 lg:py-28 px-6">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#3a1d13] border border-[#5c3a21] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#d4af37]">
            <Sparkles size={14} />
            Solapur & All India Express Laser Engraving
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight text-wrap">
            Your Memories. <br />
            <span className="text-[#d4af37] italic">Our Engraving.</span> Forever.
          </h1>

          <p className="text-lg text-[#d9c5b2] max-w-xl font-light leading-relaxed">
            Transform your photographs, logos, and creative designs into precision laser-engraved masterpieces on premium wood, slate, leather, and metal.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setActiveTab('shop')}
              className="bg-[#d4af37] hover:bg-[#c29f2f] text-[#2c1810] font-semibold px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center gap-2"
            >
              Explore Products
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className="bg-[#3a1d13] hover:bg-[#4a271a] border border-[#5c3a21] text-[#f5efe6] font-medium px-6 py-3.5 rounded-xl transition-all flex items-center gap-2"
            >
              Customise Your Product
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#4a271a] text-xs text-[#d9c5b2]">
            <div className="flex items-center gap-2">
              <Clock className="text-[#d4af37] shrink-0" size={18} />
              <span>4-Hour Express in Solapur</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-[#d4af37] shrink-0" size={18} />
              <span>100% Safe Preview Approval</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="text-[#d4af37] shrink-0" size={18} />
              <span>All India Courier Delivery</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#5c3a21] shadow-2xl bg-[#3a1d13]">
            <img 
              src="/src/assets/images/wooden_photo_engraving_1798304450853.jpg" 
              alt="Custom laser engraving on walnut wood"
              className="w-full h-[400px] lg:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/90 via-transparent to-transparent flex items-end p-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Featured Creation</span>
                <h3 className="text-xl font-serif font-bold text-white">Walnut Wood Couple Portrait</h3>
                <p className="text-xs text-[#d9c5b2]">Precision burnt memory with custom typography</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

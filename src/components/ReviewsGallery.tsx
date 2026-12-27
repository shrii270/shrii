import React from 'react';
import { INITIAL_REVIEWS } from '../data/mockData';
import { Star, Quote } from 'lucide-react';

export const ReviewsGallery: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#8c6d4f] font-semibold">Customer Testimonials</span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#2c1810]">Loved Across India & Solapur</h2>
          <p className="text-sm text-[#5c3a21] max-w-xl mx-auto">Read genuine experiences from customers who entrusted us with their timeless memories.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_REVIEWS.map((rev) => (
            <div key={rev.id} className="bg-[#f5efe6]/40 p-8 rounded-2xl border border-[#e6dcce] flex flex-col justify-between space-y-6 relative">
              <Quote className="absolute top-6 right-6 text-[#8c6d4f]/20" size={36} />
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#d4af37] text-[#d4af37]" />
                  ))}
                </div>
                <p className="text-sm text-[#2c1810] italic leading-relaxed">"{rev.comment}"</p>
              </div>

              <div className="pt-4 border-t border-[#e6dcce] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-serif font-bold text-[#2c1810]">{rev.author}</h4>
                  <span className="text-[11px] text-[#8c6d4f]">{rev.location}</span>
                </div>
                <span className="text-[10px] bg-[#3a1d13] text-[#f5efe6] px-2 py-1 rounded-md">{rev.productName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Clock, Zap, MapPin, CheckCircle } from 'lucide-react';

export const SolapurExpress: React.FC = () => {
  return (
    <section className="py-16 px-6 bg-[#3a1d13] text-[#f5efe6]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#2c1810] border border-[#5c3a21] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#d4af37]">
            <Zap size={14} />
            Solapur Local Advantage
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
            Custom Wooden Photo Engraving in Just 4 Hours!
          </h2>

          <p className="text-sm text-[#d9c5b2] leading-relaxed">
            Based right here in Solapur, Maharashtra, Woodmonk offers lightning-fast express engraving services for urgent gifts, birthdays, anniversaries, and last-minute celebrations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 bg-[#2c1810] p-4 rounded-xl border border-[#5c3a21]">
              <Clock className="text-[#d4af37] shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-xs font-semibold text-white">4-Hour Turnaround</h4>
                <p className="text-[11px] text-[#d9c5b2] mt-0.5">Subject to design approval and order confirmation.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#2c1810] p-4 rounded-xl border border-[#5c3a21]">
              <MapPin className="text-[#d4af37] shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="text-xs font-semibold text-white">Local Solapur Pickup</h4>
                <p className="text-[11px] text-[#d9c5b2] mt-0.5">Direct studio pickup or doorstep local delivery.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#2c1810] p-8 rounded-3xl border border-[#5c3a21] space-y-6">
          <h3 className="text-xl font-serif font-bold text-white">Express Service Checklist</h3>
          <ul className="space-y-3 text-xs text-[#d9c5b2]">
            <li className="flex items-center gap-2">
              <CheckCircle size={16} className="text-[#d4af37]" />
              Available for Wooden Photo Engraving & Keychains
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={16} className="text-[#d4af37]" />
              Order confirmed before 2:00 PM IST
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={16} className="text-[#d4af37]" />
              Instant WhatsApp coordination with our studio master
            </li>
          </ul>
          <a
            href="https://wa.me/919657027087?text=Hello%20Woodmonk,%20I%20want%20to%20check%204-hour%20express%20engraving%20availability%20in%20Solapur."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-[#d4af37] hover:bg-[#c29f2f] text-[#2c1810] font-bold rounded-xl text-xs transition-colors block text-center"
          >
            Enquire Solapur Express on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

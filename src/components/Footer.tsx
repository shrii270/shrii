import React from 'react';
import { MessageSquare, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  openPolicy: (policy: 'privacy' | 'shipping' | 'return' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, openPolicy }) => {
  return (
    <footer className="bg-[#2c1810] text-[#f5efe6] pt-16 pb-12 px-6 border-t border-[#3a1d13]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3a1d13]">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xl font-serif font-bold text-white">
            <span className="w-7 h-7 rounded-full bg-[#d4af37] text-[#2c1810] flex items-center justify-center text-xs font-sans font-bold">WM</span>
            WOODMONK
          </div>
          <p className="text-xs text-[#d9c5b2] leading-relaxed">
            "Your Memories. Our Engraving. Forever."<br />
            Specialising in custom laser engraving, photo portraits, nameplates, and corporate gifting in Solapur & All India.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://wa.me/919657027087"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-[#3a1d13] hover:bg-[#4a271a] text-[#d4af37] rounded-xl flex items-center justify-center transition-colors"
              title="WhatsApp"
            >
              <MessageSquare size={16} />
            </a>
            <a
              href="mailto:Woodmonk26@gmail.com"
              className="w-9 h-9 bg-[#3a1d13] hover:bg-[#4a271a] text-[#d4af37] rounded-xl flex items-center justify-center transition-colors"
              title="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-serif font-bold text-[#d4af37]">Quick Links</h4>
          <ul className="space-y-2 text-xs text-[#d9c5b2]">
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-white transition-colors">Shop All Products</button></li>
            <li><button onClick={() => setActiveTab('custom')} className="hover:text-white transition-colors">Custom Engraving Studio</button></li>
            <li><button onClick={() => setActiveTab('corporate')} className="hover:text-white transition-colors">Corporate & Bulk Orders</button></li>
            <li><button onClick={() => setActiveTab('about')} className="hover:text-white transition-colors">Solapur Express Service</button></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-serif font-bold text-[#d4af37]">Policies & Terms</h4>
          <ul className="space-y-2 text-xs text-[#d9c5b2]">
            <li><button onClick={() => openPolicy('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
            <li><button onClick={() => openPolicy('shipping')} className="hover:text-white transition-colors">Shipping & Delivery Policy</button></li>
            <li><button onClick={() => openPolicy('return')} className="hover:text-white transition-colors">Return & Refund Policy</button></li>
            <li><button onClick={() => openPolicy('terms')} className="hover:text-white transition-colors">Terms & Conditions</button></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-serif font-bold text-[#d4af37]">Contact Us</h4>
          <div className="space-y-3 text-xs text-[#d9c5b2]">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
              <span>Woodmonk Laser Studio, near chavan motars, Solapur, Maharashtra - 413006, India</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={16} className="text-[#d4af37] shrink-0" />
              <span>+91 9657027087</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#d4af37] shrink-0" />
              <span>Woodmonk26@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#d9c5b2]/70">
        <p>© {new Date().getFullYear()} WOODMONK. All Rights Reserved. Crafted with Precision in Solapur, India.</p>
        <div className="flex items-center gap-4">
          <span className="hover:text-white cursor-pointer" onClick={() => openPolicy('privacy')}>Privacy</span>
          <span>·</span>
          <span className="hover:text-white cursor-pointer" onClick={() => openPolicy('terms')}>Terms</span>
          <span>·</span>
          <span className="hover:text-white cursor-pointer" onClick={() => openPolicy('shipping')}>Shipping</span>
        </div>
      </div>
    </footer>
  );
};

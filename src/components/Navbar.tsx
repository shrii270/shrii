import React from 'react';
import { ShoppingBag, Search, ShieldCheck, UserCheck, PhoneCall, Sliders } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  setIsCartOpen: (open: boolean) => void;
  setIsTrackingOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  setIsCartOpen,
  setIsTrackingOpen,
  isAdminOpen,
  setIsAdminOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#fcfbfa]/95 backdrop-blur-md border-b border-[#e6dcce] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div 
          onClick={() => setActiveTab('home')}
          className="cursor-pointer flex items-center gap-2 text-2xl font-serif font-bold tracking-tight text-[#2c1810] whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-full bg-[#3a1d13] text-[#f5efe6] flex items-center justify-center text-sm font-sans font-bold">WM</span>
          WOODMONK
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5c3a21]">
          <button 
            onClick={() => setActiveTab('home')}
            className={`hover:text-[#2c1810] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'home' ? 'text-[#2c1810] font-semibold border-b-2 border-[#3a1d13] pb-1' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => setActiveTab('shop')}
            className={`hover:text-[#2c1810] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'shop' ? 'text-[#2c1810] font-semibold border-b-2 border-[#3a1d13] pb-1' : ''}`}
          >
            Shop Products
          </button>
          <button 
            onClick={() => setActiveTab('custom')}
            className={`hover:text-[#2c1810] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'custom' ? 'text-[#2c1810] font-semibold border-b-2 border-[#3a1d13] pb-1' : ''}`}
          >
            Custom Studio
          </button>
          <button 
            onClick={() => setActiveTab('corporate')}
            className={`hover:text-[#2c1810] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'corporate' ? 'text-[#2c1810] font-semibold border-b-2 border-[#3a1d13] pb-1' : ''}`}
          >
            Corporate & Bulk
          </button>
          <button 
            onClick={() => setActiveTab('about')}
            className={`hover:text-[#2c1810] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'about' ? 'text-[#2c1810] font-semibold border-b-2 border-[#3a1d13] pb-1' : ''}`}
          >
            About & Solapur Express
          </button>
        </nav>

        {/* Zone 3: Actions (Cart, Track, Admin) */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={() => setIsTrackingOpen(true)}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-[#5c3a21] bg-[#f0e6d8] hover:bg-[#e6dcce] px-3 py-2 rounded-lg transition-colors"
          >
            <UserCheck size={16} />
            Track Order
          </button>

          <button
            onClick={() => setIsAdminOpen(!isAdminOpen)}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition-colors ${isAdminOpen ? 'bg-[#3a1d13] text-white' : 'bg-[#f0e6d8] text-[#5c3a21] hover:bg-[#e6dcce]'}`}
            title="Toggle Admin Dashboard"
          >
            <Sliders size={16} />
            {isAdminOpen ? 'Storefront' : 'Admin Panel'}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-[#3a1d13] hover:bg-[#2c1810] text-[#f5efe6] p-2.5 rounded-lg transition-colors flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            <span className="text-xs font-semibold hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-[#2c1810] font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#fcfbfa]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

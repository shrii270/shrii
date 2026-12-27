import React, { useState } from 'react';
import { CustomEnquiry } from '../types';
import { CATEGORIES } from '../data/mockData';
import { Upload, Sparkles, CheckCircle2, MessageSquare, ShieldCheck, Image as ImageIcon } from 'lucide-react';

interface CustomStudioProps {
  onSubmitEnquiry: (enquiry: Omit<CustomEnquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export const CustomStudio: React.FC<CustomStudioProps> = ({ onSubmitEnquiry }) => {
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [material, setMaterial] = useState('Natural Walnut Wood');
  const [size, setSize] = useState('8x12 inches');
  const [customText, setCustomText] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [photoUrl, setPhotoUrl] = useState('/src/assets/images/wooden_photo_engraving_1798304450853.jpg');
  const [submitted, setSubmitted] = useState(false);

  const samplePhotos = [
    { name: 'Couple Portrait', url: '/src/assets/images/wooden_photo_engraving_1798304450853.jpg' },
    { name: 'Family Nameplate', url: '/src/assets/images/wooden_nameplate_custom_1798304453068.jpg' },
    { name: 'Slate Stone Memorial', url: '/src/assets/images/slate_stone_engraving_1798304450907.jpg' },
    { name: 'Leather Tag Monogram', url: '/src/assets/images/leather_engraving_tag_1798304451953.jpg' },
    { name: 'Corporate Logo Plaque', url: '/src/assets/images/corporate_logo_engraving_1798304466002.jpg' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !mobile || !deliveryLocation) {
      alert('Please fill in your Name, Mobile Number, and Delivery Location.');
      return;
    }

    onSubmitEnquiry({
      customerName,
      mobile,
      email,
      category,
      material,
      size,
      customText,
      specialInstructions,
      deliveryLocation,
      photoUrl,
    });

    setSubmitted(true);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello Woodmonk! I want to place a Custom Engraving Order.\nName: ${customerName}\nCategory: ${category}\nMaterial: ${material}\nSize: ${size}\nCustom Text: ${customText}\nLocation: ${deliveryLocation}`
    );
    window.open(`https://wa.me/919657027087?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 px-6 bg-[#2c1810] text-[#f5efe6]">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#3a1d13] border border-[#5c3a21] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#d4af37]">
            <Sparkles size={14} />
            Interactive Custom Studio
          </div>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-white">Make It Personal. Make It Yours.</h2>
          <p className="text-sm text-[#d9c5b2] max-w-2xl mx-auto">
            Upload your photograph, logo or creative artwork. Select your preferred engraving material and size. Our designers will send you a preview and quotation before production begins.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#3a1d13] border border-[#5c3a21] rounded-3xl p-8 lg:p-12 text-center space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-[#d4af37] text-[#2c1810] rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-white">Custom Enquiry Submitted Successfully!</h3>
              <p className="text-sm text-[#d9c5b2] max-w-lg mx-auto">
                Thank you, <span className="text-[#d4af37] font-semibold">{customerName}</span>. Our design team in Solapur is preparing your laser engraving preview and quotation. We will contact you via WhatsApp / phone shortly.
              </p>
            </div>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 bg-[#d4af37] text-[#2c1810] font-semibold rounded-xl text-xs hover:bg-[#c29f2f] transition-colors"
              >
                Submit Another Request
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="px-6 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-xl text-xs transition-colors flex items-center gap-2"
              >
                <MessageSquare size={16} />
                Continue on WhatsApp
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#3a1d13] border border-[#5c3a21] rounded-3xl p-8 lg:p-10 shadow-2xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Sharma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Mobile Number (WhatsApp) *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98220 00000"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Email Address</label>
                <input
                  type="email"
                  placeholder="rajesh@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Delivery Location (City / Pincode) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Solapur, Maharashtra - 413001"
                  value={deliveryLocation}
                  onChange={(e) => setDeliveryLocation(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Product Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                >
                  {CATEGORIES.map((c, idx) => (
                    <option key={idx} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Material Selection</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="Natural Walnut Wood">Natural Walnut Wood</option>
                  <option value="Solid Oak Wood">Solid Oak Wood</option>
                  <option value="Natural Black Slate Stone">Natural Black Slate Stone</option>
                  <option value="Engineered Premium MDF">Engineered Premium MDF</option>
                  <option value="Full-Grain Tan Leather">Full-Grain Tan Leather</option>
                  <option value="Anodized Coated Metal">Anodized Coated Metal</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#5c3a21]">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Preferred Product Size & Dimensions</label>
                <input
                  type="text"
                  placeholder="e.g. 8x12 inches or Custom Size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#d9c5b2]">Custom Text / Names / Dates to Engrave</label>
                <input
                  type="text"
                  placeholder="e.g. Priya & Rahul | Est. 14.10.2021"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#5c3a21]">
              <label className="text-xs font-semibold text-[#d9c5b2] block">Upload Photograph or Select Sample Reference *</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {samplePhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setPhotoUrl(photo.url)}
                    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all p-1 bg-[#2c1810] ${photoUrl === photo.url ? 'border-[#d4af37]' : 'border-transparent hover:border-[#5c3a21]'}`}
                  >
                    <img src={photo.url} alt={photo.name} className="w-full h-20 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <span className="text-[10px] text-center block mt-1 text-[#d9c5b2] truncate">{photo.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#d9c5b2]">Special Instructions or Design Notes</label>
              <textarea
                rows={3}
                placeholder="Mention any specific arrangement, font preference, or cropping instructions..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-[#2c1810] border border-[#5c3a21] rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#5c3a21]">
              <div className="flex items-center gap-2 text-xs text-[#d9c5b2]">
                <ShieldCheck size={16} className="text-[#d4af37]" />
                <span>Custom orders undergo design preview approval before production.</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="flex-1 sm:flex-none px-6 py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare size={16} />
                  Order via WhatsApp
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-8 py-3.5 bg-[#d4af37] hover:bg-[#c29f2f] text-[#2c1810] font-bold rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Upload size={16} />
                  Submit Custom Enquiry
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

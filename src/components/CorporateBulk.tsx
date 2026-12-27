import React, { useState } from 'react';
import { Briefcase, Send, CheckCircle2 } from 'lucide-react';

export const CorporateBulk: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    mobile: '',
    quantity: '50-100 units',
    requirements: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#f5efe6] px-3 py-1.5 rounded-full text-xs font-semibold text-[#3a1d13]">
            <Briefcase size={14} />
            B2B & Corporate Gifting
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#2c1810]">
            Elevate Your Brand with Custom Laser Engraved Corporate Gifts
          </h2>
          <p className="text-sm text-[#5c3a21] leading-relaxed">
            From executive wooden desk organizers and acrylic recognition plaques to custom branded leather journals and metal laser-marked giveaways, Woodmonk delivers precision craftsmanship at scale for corporations, events, and festive gifting.
          </p>
          <ul className="space-y-3 text-sm text-[#5c3a21]">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
              Special corporate volume pricing & GST invoices.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
              Digital sample rendering with your company logo.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
              Pan-India secure bulk dispatch.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-[#f5efe6] p-8 lg:p-10 rounded-3xl border border-[#e6dcce] shadow-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 bg-[#3a1d13] text-[#f5efe6] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2c1810]">Bulk Enquiry Submitted!</h3>
                <p className="text-xs text-[#5c3a21]">Our corporate sales manager will reach out within 2 hours with wholesale quotations.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold mt-4"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-serif font-bold text-[#2c1810] mb-2">Request Corporate Quotation</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Company Name *"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Contact Person Name *"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Business Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                </div>
                <select
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                >
                  <option value="25-50 units">25 - 50 units</option>
                  <option value="50-200 units">50 - 200 units</option>
                  <option value="200+ units">200+ units (Large Enterprise)</option>
                </select>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your corporate gifting requirements or attach logo link..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full bg-white border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                ></textarea>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#3a1d13] hover:bg-[#2c1810] text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Submit Corporate Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

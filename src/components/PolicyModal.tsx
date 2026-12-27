import React from 'react';
import { X, Shield, Truck, RotateCcw, FileText } from 'lucide-react';

interface PolicyModalProps {
  policyType: 'privacy' | 'shipping' | 'return' | 'terms' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield size={20} className="text-[#3a1d13]" />,
      body: `At WOODMONK, we take your privacy seriously. Any photographs, logos, or personal details uploaded for custom engraving are handled with strict confidentiality. We never share or sell customer data to third parties. Uploaded photo files are securely stored and deleted upon order fulfillment if requested.`
    },
    shipping: {
      title: 'Shipping & Delivery Policy',
      icon: <Truck size={20} className="text-[#3a1d13]" />,
      body: `We provide All India courier delivery through reliable logistics partners (Bluedart, Delhivery, DTDC). Standard delivery takes 3-7 business days depending on location. For customers in Solapur, we offer 4-hour express engraving and local pickup/delivery subject to order confirmation before 2:00 PM IST.`
    },
    return: {
      title: 'Return & Refund Policy',
      icon: <RotateCcw size={20} className="text-[#3a1d13]" />,
      body: `Because all WOODMONK products are custom laser-engraved to individual specifications, we cannot accept returns for personalised items unless there is a manufacturing defect or transit damage. Unpersonalised ready-to-buy items can be returned within 7 days in original condition. Contact our WhatsApp support for quick resolution.`
    },
    terms: {
      title: 'Terms & Conditions',
      icon: <FileText size={20} className="text-[#3a1d13]" />,
      body: `By using the WOODMONK website and placing orders, you agree to our terms. Customers must ensure they own the copyright or have permission for any photographs or logos uploaded for custom engraving. WOODMONK reserves the right to decline prohibited or objectionable content.`
    }
  }[policyType];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e6dcce] flex flex-col">
        <div className="p-6 border-b border-[#e6dcce] flex items-center justify-between bg-[#f5efe6]/50">
          <div className="flex items-center gap-2">
            {content.icon}
            <h3 className="text-lg font-serif font-bold text-[#2c1810]">{content.title}</h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-[#2c1810] font-bold text-lg">✕</button>
        </div>

        <div className="p-6 space-y-4 text-xs text-[#5c3a21] leading-relaxed">
          <p>{content.body}</p>
        </div>

        <div className="p-6 border-t border-[#e6dcce] bg-[#f5efe6]/40 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Order, CustomEnquiry } from '../types';
import { Search, Package, Clock, CheckCircle2, Truck } from 'lucide-react';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  enquiries: CustomEnquiry[];
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  orders,
  enquiries,
}) => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrders, setFoundOrders] = useState<Order[]>([]);
  const [foundEnquiries, setFoundEnquiries] = useState<CustomEnquiry[]>([]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const matchedOrders = orders.filter(
      o => o.id.toLowerCase().includes(query.toLowerCase()) || o.mobile.includes(query)
    );
    const matchedEnquiries = enquiries.filter(
      en => en.customerName.toLowerCase().includes(query.toLowerCase()) || en.mobile.includes(query)
    );

    setFoundOrders(matchedOrders);
    setFoundEnquiries(matchedEnquiries);
    setSearched(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#e6dcce] max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-[#e6dcce] flex items-center justify-between bg-[#f5efe6]/50">
          <div className="flex items-center gap-2">
            <Package size={20} className="text-[#3a1d13]" />
            <h3 className="text-lg font-serif font-bold text-[#2c1810]">Track Order & Custom Enquiries</h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-[#2c1810] font-bold text-lg">✕</button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={16} />
              <input
                type="text"
                placeholder="Enter Order ID (e.g. WM-123456) or Mobile Number..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold">
              Track
            </button>
          </form>

          {searched && (
            <div className="space-y-6">
              {foundOrders.length === 0 && foundEnquiries.length === 0 ? (
                <div className="text-center py-10 text-stone-500 text-xs">
                  No orders or enquiries found for "{query}". Try searching by mobile number or order ID.
                </div>
              ) : (
                <>
                  {foundOrders.map((ord) => (
                    <div key={ord.id} className="bg-[#f5efe6]/40 p-5 rounded-2xl border border-[#e6dcce] space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-[#3a1d13]">Order ID: {ord.id}</span>
                        <span className="text-[10px] bg-[#3a1d13] text-[#f5efe6] px-2.5 py-1 rounded-md">{ord.status}</span>
                      </div>
                      <p className="text-xs text-[#5c3a21]">Customer: {ord.customerName} ({ord.mobile})</p>
                      <div className="text-xs text-[#8c6d4f] pt-2 border-t border-[#e6dcce] flex justify-between">
                        <span>Total: ₹{ord.totalAmount}</span>
                        <span>Date: {ord.createdAt}</span>
                      </div>
                    </div>
                  ))}

                  {foundEnquiries.map((en) => (
                    <div key={en.id} className="bg-[#f5efe6]/40 p-5 rounded-2xl border border-[#e6dcce] space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-[#3a1d13]">Custom Enquiry: {en.category}</span>
                        <span className="text-[10px] bg-amber-600 text-white px-2.5 py-1 rounded-md">{en.status}</span>
                      </div>
                      <p className="text-xs text-[#5c3a21]">Material: {en.material} | Size: {en.size}</p>
                      {en.quotedPrice && (
                        <p className="text-xs font-bold text-[#2c1810]">Quoted Price: ₹{en.quotedPrice}</p>
                      )}
                      <p className="text-[11px] text-[#8c6d4f]">Customer: {en.customerName} ({en.mobile})</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { ShieldCheck, CheckCircle2, Lock, CreditCard, Wallet, Truck, Building } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discount: number;
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  discount,
  onOrderPlaced,
}) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR');
  const [orderPlaced, setOrderPlaced] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !address || !city || !pincode) {
      alert('Please fill in all required shipping address details.');
      return;
    }

    const newOrder: Order = {
      id: `WM-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: name,
      mobile,
      email,
      items: [...cart],
      totalAmount: total,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery (COD)' ? 'Pending COD' : 'Paid',
      deliveryAddress: `${address}, ${city} - ${pincode}`,
      status: 'Order Confirmed',
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    onOrderPlaced(newOrder);
    setOrderPlaced(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#e6dcce] max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-[#e6dcce] flex items-center justify-between bg-[#f5efe6]/50">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-[#3a1d13]" />
            <h3 className="text-lg font-serif font-bold text-[#2c1810]">Secure Checkout</h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-[#2c1810] font-bold text-lg">✕</button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {orderPlaced ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 size={36} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-[#2c1810]">Order Placed Successfully!</h3>
                <p className="text-xs text-[#5c3a21]">
                  Your Order ID is <span className="font-bold text-[#3a1d13]">{orderPlaced.id}</span>. We have sent a confirmation message to <span className="font-semibold">{orderPlaced.mobile}</span>.
                </p>
              </div>

              <div className="bg-[#f5efe6] p-4 rounded-2xl text-left space-y-2 text-xs text-[#5c3a21] max-w-md mx-auto">
                <div className="flex justify-between">
                  <span>Customer Name:</span>
                  <span className="font-semibold text-[#2c1810]">{orderPlaced.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Address:</span>
                  <span className="font-semibold text-[#2c1810]">{orderPlaced.deliveryAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount Paid:</span>
                  <span className="font-semibold text-[#2c1810]">₹{orderPlaced.totalAmount} ({orderPlaced.paymentMethod})</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold hover:bg-[#2c1810] transition-colors"
              >
                Return to Storefront
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-serif font-bold text-[#2c1810] border-b border-[#e6dcce] pb-2">1. Shipping & Contact Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number (WhatsApp) *"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address (Optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address, House No. / Building *"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="City (e.g. Solapur / Pune) *"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Pincode (e.g. 413001) *"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-3 text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <h4 className="text-sm font-serif font-bold text-[#2c1810] border-b border-[#e6dcce] pb-2">2. Payment Method</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'UPI / QR', label: 'UPI / QR', icon: <Wallet size={16} /> },
                    { id: 'Credit / Debit Card', label: 'Cards', icon: <CreditCard size={16} /> },
                    { id: 'Net Banking', label: 'Net Banking', icon: <Building size={16} /> },
                    { id: 'Cash on Delivery (COD)', label: 'COD', icon: <Truck size={16} /> },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-2 transition-all ${paymentMethod === m.id ? 'bg-[#3a1d13] text-white border-[#3a1d13]' : 'bg-[#f5efe6]/40 text-[#5c3a21] border-[#e6dcce] hover:border-[#3a1d13]'}`}
                    >
                      {m.icon}
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#f5efe6]/60 p-4 rounded-2xl flex items-center justify-between text-sm font-bold text-[#2c1810]">
                <span>Total Payable Amount</span>
                <span>₹{total}</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#3a1d13] hover:bg-[#2c1810] text-white font-bold rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <ShieldCheck size={18} className="text-[#d4af37]" />
                Complete Secure Payment & Place Order
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

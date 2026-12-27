import React, { useState } from 'react';
import { CartItem } from '../types';
import { ShoppingBag, Trash2, ArrowRight, Tag, X } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, qty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: (discountAmount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'MONK10' || couponCode.toUpperCase() === 'WOODFIRST') {
      const disc = Math.round(subtotal * 0.1);
      setDiscount(disc);
      setCouponMessage('10% discount applied successfully!');
    } else if (couponCode.toUpperCase() === 'SOLAPUR4H') {
      setDiscount(150);
      setCouponMessage('₹150 Solapur Express discount applied!');
    } else {
      setCouponMessage('Invalid coupon code. Try MONK10 or SOLAPUR4H');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 border-b border-[#e6dcce] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#3a1d13]" />
            <h3 className="text-lg font-serif font-bold text-[#2c1810]">Your Shopping Cart ({cart.length})</h3>
          </div>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-[#2c1810]">
            <X size={20} />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <ShoppingBag size={48} className="mx-auto text-stone-300" />
              <p className="text-sm text-[#5c3a21]">Your cart is currently empty.</p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-2xl border border-[#e6dcce] bg-[#f5efe6]/30">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-xl border border-[#e6dcce]"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-serif font-bold text-[#2c1810] line-clamp-1">{item.product.name}</h4>
                  <p className="text-[11px] text-[#8c6d4f]">Size: {item.selectedSize} | Material: {item.selectedMaterial}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-[#2c1810]">₹{item.product.price}</span>
                    <div className="flex items-center gap-2">
                      <select
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(idx, parseInt(e.target.value))}
                        className="bg-white border border-[#e6dcce] rounded-md px-2 py-1 text-xs text-[#2c1810]"
                      >
                        {[1, 2, 3, 4, 5].map(q => (
                          <option key={q} value={q}>{q}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#e6dcce] bg-[#f5efe6]/50 space-y-4">
            {/* Coupon Code */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={14} />
                <input
                  type="text"
                  placeholder="Promo Code (e.g. MONK10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-[#e6dcce] rounded-xl text-xs uppercase text-[#2c1810]"
                />
              </div>
              <button type="submit" className="px-4 py-2 bg-[#3a1d13] text-white rounded-xl text-xs font-semibold">
                Apply
              </button>
            </form>
            {couponMessage && <p className="text-[11px] text-[#8c6d4f]">{couponMessage}</p>}

            <div className="space-y-1.5 text-xs text-[#5c3a21]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#2c1810] pt-2 border-t border-[#e6dcce]">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => onProceedToCheckout(discount)}
              className="w-full py-3.5 bg-[#3a1d13] hover:bg-[#2c1810] text-white font-bold rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Proceed to Secure Checkout
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

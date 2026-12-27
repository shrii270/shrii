import React, { useState } from 'react';
import { Product, CustomEnquiry, Order } from '../types';
import { CATEGORIES } from '../data/mockData';
import { Sliders, Package, Users, DollarSign, Plus, Trash2, CheckCircle, FileText, ExternalLink } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  enquiries: CustomEnquiry[];
  onUpdateEnquiryStatus: (id: string, status: CustomEnquiry['status'], quotedPrice?: number) => void;
  orders: Order[];
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onAddProduct,
  onDeleteProduct,
  enquiries,
  onUpdateEnquiryStatus,
  orders,
  onUpdateOrderStatus,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'products' | 'enquiries' | 'orders' | 'analytics'>('enquiries');
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProd, setNewProd] = useState({
    name: '',
    category: CATEGORIES[0].name,
    price: 1499,
    description: '',
    image: '/src/assets/images/wooden_photo_engraving_1798304450853.jpg',
    sizes: '6x8 inches, 8x12 inches',
    materials: 'Natural Walnut Wood',
  });

  const [quoteInputs, setQuoteInputs] = useState<{ [key: string]: string }>({});

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: `wm-${Date.now()}`,
      name: newProd.name,
      category: newProd.category as any,
      price: Number(newProd.price),
      description: newProd.description,
      image: newProd.image,
      sizes: newProd.sizes.split(',').map(s => s.trim()),
      materials: newProd.materials.split(',').map(m => m.trim()),
      rating: 5.0,
      reviewsCount: 1,
      bestseller: false,
      expressEligible: true,
    };
    onAddProduct(product);
    setIsAddingProduct(false);
    setNewProd({
      name: '',
      category: CATEGORIES[0].name,
      price: 1499,
      description: '',
      image: '/src/assets/images/wooden_photo_engraving_1798304450853.jpg',
      sizes: '6x8 inches, 8x12 inches',
      materials: 'Natural Walnut Wood',
    });
  };

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="py-12 px-6 bg-[#f5efe6]/40 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#2c1810] text-[#f5efe6] p-8 rounded-3xl shadow-xl">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#3a1d13] text-[#d4af37] px-3 py-1 rounded-full text-xs font-semibold mb-2">
              <Sliders size={14} />
              Woodmonk Admin Console
            </div>
            <h1 className="text-3xl font-serif font-bold">Store Management & Custom Enquiries</h1>
            <p className="text-xs text-[#d9c5b2] mt-1">Manage product catalogue, review custom engraving uploads, and send quotations.</p>
          </div>

          <div className="flex items-center gap-2 bg-[#3a1d13] p-1.5 rounded-xl border border-[#5c3a21]">
            <button
              onClick={() => setActiveSubTab('enquiries')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${activeSubTab === 'enquiries' ? 'bg-[#d4af37] text-[#2c1810]' : 'text-[#f5efe6] hover:text-white'}`}
            >
              Custom Enquiries ({enquiries.length})
            </button>
            <button
              onClick={() => setActiveSubTab('orders')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${activeSubTab === 'orders' ? 'bg-[#d4af37] text-[#2c1810]' : 'text-[#f5efe6] hover:text-white'}`}
            >
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveSubTab('products')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${activeSubTab === 'products' ? 'bg-[#d4af37] text-[#2c1810]' : 'text-[#f5efe6] hover:text-white'}`}
            >
              Products ({products.length})
            </button>
            <button
              onClick={() => setActiveSubTab('analytics')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${activeSubTab === 'analytics' ? 'bg-[#d4af37] text-[#2c1810]' : 'text-[#f5efe6] hover:text-white'}`}
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Custom Enquiries Management */}
        {activeSubTab === 'enquiries' && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#2c1810]">Customer Custom Engraving Enquiries</h2>
            {enquiries.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-[#e6dcce] text-center text-stone-500 text-xs">
                No custom engraving enquiries received yet. Try submitting one from the Custom Studio!
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((en) => (
                  <div key={en.id} className="bg-white p-6 rounded-2xl border border-[#e6dcce] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-3 aspect-[4/3] rounded-xl overflow-hidden bg-[#f5efe6]">
                      <img src={en.photoUrl} alt="Customer upload" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>

                    <div className="lg:col-span-5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase font-bold text-[#3a1d13]">{en.category}</span>
                        <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-semibold">{en.status}</span>
                      </div>
                      <h3 className="text-base font-serif font-bold text-[#2c1810]">{en.customerName} ({en.mobile})</h3>
                      <p className="text-xs text-[#5c3a21]">Material: {en.material} | Size: {en.size}</p>
                      {en.customText && <p className="text-xs text-[#8c6d4f]">Engrave Text: "{en.customText}"</p>}
                      <p className="text-xs text-stone-500">Location: {en.deliveryLocation}</p>
                      {en.specialInstructions && <p className="text-xs text-stone-600 italic">Notes: {en.specialInstructions}</p>}
                    </div>

                    <div className="lg:col-span-4 space-y-3 bg-[#f5efe6]/40 p-4 rounded-xl border border-[#e6dcce]">
                      <label className="text-xs font-semibold text-[#2c1810] block">Send Quote & Update Status</label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="Quote Price (₹)"
                          value={quoteInputs[en.id] || ''}
                          onChange={(e) => setQuoteInputs({ ...quoteInputs, [en.id]: e.target.value })}
                          className="w-full bg-white border border-[#e6dcce] rounded-lg px-3 py-2 text-xs text-[#2c1810]"
                        />
                        <button
                          onClick={() => {
                            const price = Number(quoteInputs[en.id]);
                            if (price) {
                              onUpdateEnquiryStatus(en.id, 'Quote Sent', price);
                              alert(`Quotation of ₹${price} sent to ${en.customerName}!`);
                            }
                          }}
                          className="px-4 py-2 bg-[#3a1d13] text-white rounded-lg text-xs font-semibold whitespace-nowrap"
                        >
                          Send Quote
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {['Design Approved', 'In Production', 'Dispatched', 'Delivered'].map((st) => (
                          <button
                            key={st}
                            onClick={() => onUpdateEnquiryStatus(en.id, st as any)}
                            className={`px-2.5 py-1 text-[10px] font-medium rounded transition-colors ${en.status === st ? 'bg-[#3a1d13] text-white' : 'bg-white text-[#5c3a21] border border-[#e6dcce]'}`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Management */}
        {activeSubTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#2c1810]">Customer Orders</h2>
            {orders.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-[#e6dcce] text-center text-stone-500 text-xs">
                No orders placed yet.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div key={ord.id} className="bg-white p-6 rounded-2xl border border-[#e6dcce] shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-[#e6dcce]">
                      <div>
                        <span className="text-xs font-bold text-[#3a1d13]">Order ID: {ord.id}</span>
                        <h3 className="text-sm font-serif font-bold text-[#2c1810] mt-0.5">{ord.customerName} ({ord.mobile})</h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs bg-[#f5efe6] px-3 py-1 rounded-lg font-semibold text-[#3a1d13]">₹{ord.totalAmount} ({ord.paymentMethod})</span>
                        <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg font-semibold">{ord.status}</span>
                      </div>
                    </div>

                    <div className="text-xs text-[#5c3a21]">
                      <p><strong>Delivery Address:</strong> {ord.deliveryAddress}</p>
                      <p className="mt-1"><strong>Items:</strong> {ord.items.map(i => `${i.quantity}x ${i.product.name} (${i.selectedSize})`).join(', ')}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <span className="text-xs font-semibold text-[#8c6d4f]">Update Status:</span>
                      {['Order Confirmed', 'Processing', 'Engraving in Progress', 'Dispatched', 'Delivered'].map((st) => (
                        <button
                          key={st}
                          onClick={() => onUpdateOrderStatus(ord.id, st as any)}
                          className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${ord.status === st ? 'bg-[#3a1d13] text-white' : 'bg-[#f5efe6] text-[#5c3a21] hover:bg-[#e6dcce]'}`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Product Catalogue Management */}
        {activeSubTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-[#2c1810]">Product Catalogue Management</h2>
              <button
                onClick={() => setIsAddingProduct(!isAddingProduct)}
                className="px-4 py-2.5 bg-[#3a1d13] text-white text-xs font-semibold rounded-xl flex items-center gap-2"
              >
                <Plus size={16} />
                {isAddingProduct ? 'Cancel' : 'Add New Product'}
              </button>
            </div>

            {isAddingProduct && (
              <form onSubmit={handleCreateProduct} className="bg-white p-6 rounded-2xl border border-[#e6dcce] shadow-sm space-y-4">
                <h3 className="text-base font-serif font-bold text-[#2c1810]">Add Product to Catalogue</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Product Name *"
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    className="bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-2.5 text-xs text-[#2c1810]"
                  />
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                    className="bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-2.5 text-xs text-[#2c1810]"
                  >
                    {CATEGORIES.map((c, i) => (
                      <option key={i} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    required
                    placeholder="Price (₹) *"
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                    className="bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-2.5 text-xs text-[#2c1810]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Sizes (comma separated) *"
                    value={newProd.sizes}
                    onChange={(e) => setNewProd({ ...newProd, sizes: e.target.value })}
                    className="bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-2.5 text-xs text-[#2c1810]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Product Description *"
                  value={newProd.description}
                  onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                  className="w-full bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl px-4 py-2.5 text-xs text-[#2c1810]"
                ></textarea>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#3a1d13] text-white font-semibold rounded-xl text-xs"
                >
                  Save Product
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-5 rounded-2xl border border-[#e6dcce] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-xl" referrerPolicy="no-referrer" />
                    <div>
                      <h3 className="text-xs font-serif font-bold text-[#2c1810] line-clamp-1">{p.name}</h3>
                      <span className="text-xs font-bold text-[#3a1d13]">₹{p.price}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteProduct(p.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics */}
        {activeSubTab === 'analytics' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-[#e6dcce] space-y-2">
              <span className="text-xs text-[#8c6d4f] font-semibold">Total Revenue</span>
              <h3 className="text-3xl font-bold text-[#2c1810]">₹{totalSales}</h3>
              <p className="text-[11px] text-emerald-700 font-medium">+18% vs last month</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#e6dcce] space-y-2">
              <span className="text-xs text-[#8c6d4f] font-semibold">Total Orders</span>
              <h3 className="text-3xl font-bold text-[#2c1810]">{orders.length}</h3>
              <p className="text-[11px] text-emerald-700 font-medium">100% fulfillment rate</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#e6dcce] space-y-2">
              <span className="text-xs text-[#8c6d4f] font-semibold">Custom Enquiries</span>
              <h3 className="text-3xl font-bold text-[#2c1810]">{enquiries.length}</h3>
              <p className="text-[11px] text-amber-700 font-medium">Pending quote approval</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

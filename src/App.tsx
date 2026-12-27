import React, { useState } from 'react';
import { INITIAL_PRODUCTS } from './data/mockData';
import { Product, CartItem, CustomEnquiry, Order } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomStudio } from './components/CustomStudio';
import { CorporateBulk } from './components/CorporateBulk';
import { HowItWorks } from './components/HowItWorks';
import { SolapurExpress } from './components/SolapurExpress';
import { ReviewsGallery } from './components/ReviewsGallery';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginModal } from './components/LoginModal';
import { PolicyModal } from './components/PolicyModal';
import { Footer } from './components/Footer';
import { MessageSquare } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [enquiries, setEnquiries] = useState<CustomEnquiry[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // User & Admin Session State
  const [customerUser, setCustomerUser] = useState<{ name: string; mobile: string } | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'shipping' | 'return' | 'terms' | null>(null);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);

  // Cart actions
  const handleAddToCart = (product: Product, size: string, material: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === size && item.selectedMaterial === material
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, selectedSize: size, selectedMaterial: material, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, size: string, material: string) => {
    setCart([{ product, selectedSize: size, selectedMaterial: material, quantity: 1 }]);
    setCheckoutDiscount(0);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, quantity: number) => {
    setCart(prev => {
      const updated = [...prev];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart(prev => prev.filter((_, idx) => idx !== index));
  };

  // Enquiry submission
  const handleSubmitEnquiry = (enquiryData: Omit<CustomEnquiry, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: CustomEnquiry = {
      ...enquiryData,
      customerName: customerUser ? customerUser.name : enquiryData.customerName,
      mobile: customerUser ? customerUser.mobile : enquiryData.mobile,
      id: `WM-ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending Quote',
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
  };

  // Admin actions
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateEnquiryStatus = (id: string, status: CustomEnquiry['status'], quotedPrice?: number) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status, ...(quotedPrice !== undefined ? { quotedPrice } : {}) } : e));
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbfa] text-[#2c1810]">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        setIsCartOpen={setIsCartOpen}
        setIsTrackingOpen={setIsTrackingOpen}
        isAdminOpen={isAdminOpen}
        setIsAdminOpen={setIsAdminOpen}
        setIsLoginOpen={setIsLoginOpen}
        customerUser={customerUser}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {isAdminOpen ? (
          <AdminDashboard
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            enquiries={enquiries}
            onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <>
                <Hero setActiveTab={setActiveTab} />
                <CategoryGrid
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  setActiveTab={setActiveTab}
                />
                <ProductCatalog
                  products={products}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                />
                <CustomStudio onSubmitEnquiry={handleSubmitEnquiry} />
                <SolapurExpress />
                <CorporateBulk />
                <HowItWorks />
                <ReviewsGallery />
              </>
            )}

            {activeTab === 'shop' && (
              <ProductCatalog
                products={products}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            )}

            {activeTab === 'custom' && (
              <CustomStudio onSubmitEnquiry={handleSubmitEnquiry} />
            )}

            {activeTab === 'corporate' && (
              <CorporateBulk />
            )}

            {activeTab === 'about' && (
              <div className="space-y-12 py-16">
                <section className="max-w-4xl mx-auto px-6 space-y-6">
                  <span className="text-xs uppercase tracking-widest text-[#8c6d4f] font-semibold">About Woodmonk</span>
                  <h1 className="text-4xl font-serif font-bold text-[#2c1810]">"Your Memories. Our Engraving. Forever."</h1>
                  <p className="text-sm text-[#5c3a21] leading-relaxed">
                    WOODMONK is a premier custom laser engraving brand founded in Solapur, Maharashtra. We combine advanced high-precision fiber and CO2 laser engraving technology with natural organic materials like walnut oak wood, natural black slate, and full-grain leather to turn your photographs, memories, and corporate logos into lifelong keepsakes.
                  </p>
                </section>
                <SolapurExpress />
                <HowItWorks />
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} openPolicy={setActivePolicy} />

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href="https://wa.me/919657027087?text=Hello%20Woodmonk,%20I%20have%20an%20enquiry%20regarding%20custom%20laser%20engraving."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={24} />
      </a>

      {/* Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={(discountAmt) => {
          setCheckoutDiscount(discountAmt);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        discount={checkoutDiscount}
        onOrderPlaced={(newOrder) => {
          setOrders(prev => [newOrder, ...prev]);
          setCart([]);
        }}
      />

      <OrderTrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        orders={orders}
        enquiries={enquiries}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        customerUser={customerUser}
        onCustomerLogin={(name, mobile) => {
          setCustomerUser({ name, mobile });
          setIsAdminOpen(false);
        }}
        onAdminLogin={() => {
          setIsAdminOpen(true);
        }}
        onLogout={() => {
          setCustomerUser(null);
        }}
      />

      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}

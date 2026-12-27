import React, { useState } from 'react';
import { User, Lock, ShieldCheck, ArrowRight, X, Phone, Mail } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCustomerLogin: (name: string, mobile: string) => void;
  onAdminLogin: () => void;
  customerUser: { name: string; mobile: string } | null;
  onLogout: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onCustomerLogin,
  onAdminLogin,
  customerUser,
  onLogout,
}) => {
  const [mode, setMode] = useState<'customer' | 'admin'>('customer');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');

  if (!isOpen) return null;

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      alert('Please enter your Name and Mobile Number.');
      return;
    }
    onCustomerLogin(name, mobile);
    onClose();
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === 'admin' && adminPass === 'woodmonk2026') {
      onAdminLogin();
      onClose();
    } else {
      setAdminError('Invalid admin credentials. Use user: admin, pass: woodmonk2026');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#e6dcce] flex flex-col animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-[#e6dcce] flex items-center justify-between bg-[#f5efe6]/50">
          <div className="flex items-center gap-2">
            <User size={18} className="text-[#3a1d13]" />
            <h3 className="text-lg font-serif font-bold text-[#2c1810]">
              {customerUser ? 'My Account' : 'WOODMONK Portal Access'}
            </h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-[#2c1810] font-bold text-lg">✕</button>
        </div>

        <div className="p-6 space-y-6">
          {customerUser ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-[#3a1d13] text-[#d4af37] rounded-full flex items-center justify-center mx-auto text-xl font-bold font-serif">
                {customerUser.name.charAt(0)}
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-serif font-bold text-[#2c1810]">{customerUser.name}</h4>
                <p className="text-xs text-[#8c6d4f]">Mobile: {customerUser.mobile}</p>
                <p className="text-[11px] text-emerald-700 font-medium">Logged in successfully to Woodmonk Customer Account</p>
              </div>

              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl text-xs transition-colors"
              >
                Log Out
              </button>
            </div>
          ) : (
            <>
              {/* Role Selection Tabs */}
              <div className="flex bg-[#f5efe6] p-1 rounded-xl">
                <button
                  onClick={() => setMode('customer')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${mode === 'customer' ? 'bg-[#3a1d13] text-white shadow' : 'text-[#5c3a21] hover:text-[#2c1810]'}`}
                >
                  Customer Login
                </button>
                <button
                  onClick={() => setMode('admin')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${mode === 'admin' ? 'bg-[#3a1d13] text-white shadow' : 'text-[#5c3a21] hover:text-[#2c1810]'}`}
                >
                  Admin Portal
                </button>
              </div>

              {mode === 'customer' ? (
                <form onSubmit={handleCustomerSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#5c3a21]">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={16} />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#5c3a21]">Mobile Number (WhatsApp)</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={16} />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9657027087"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#3a1d13] hover:bg-[#2c1810] text-white font-bold rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-2 mt-2"
                  >
                    Customer Sign In / Register
                    <ArrowRight size={16} />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleAdminSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#5c3a21]">Admin Username</label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={16} />
                      <input
                        type="text"
                        required
                        placeholder="admin"
                        value={adminUser}
                        onChange={(e) => setAdminUser(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#5c3a21]">Admin Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c6d4f]" size={16} />
                      <input
                        type="password"
                        required
                        placeholder="••••••••••••"
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-[#f5efe6]/40 border border-[#e6dcce] rounded-xl text-xs text-[#2c1810] focus:outline-none focus:border-[#3a1d13]"
                      />
                    </div>
                  </div>

                  {adminError && <p className="text-[11px] text-red-600 font-medium">{adminError}</p>}

                  <p className="text-[11px] text-stone-500 italic">Hint: username: <code className="bg-stone-100 px-1 py-0.5 rounded">admin</code>, password: <code className="bg-stone-100 px-1 py-0.5 rounded">woodmonk2026</code></p>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#d4af37] hover:bg-[#c29f2f] text-[#2c1810] font-bold rounded-xl text-xs transition-colors shadow-lg flex items-center justify-center gap-2 mt-2"
                  >
                    Access Admin Dashboard
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

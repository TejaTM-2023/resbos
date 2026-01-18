import React, { useState } from 'react';
import { Mail, Lock, User, Store, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { View } from '../../types';
import { APP_LOGO } from '../../constants';

interface SignupProps {
  onSignup: () => void;
  onNavigate: (view: View) => void;
}

export const Signup: React.FC<SignupProps> = ({ onSignup, onNavigate }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
        setStep(step + 1);
    } else {
        setIsLoading(true);
        setTimeout(() => {
          setIsLoading(false);
          onSignup();
        }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-900">
      {/* Left: Marketing / Visuals */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-brand-900 items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-indigo-900 to-slate-900 z-0"></div>
        <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" alt="Restaurant Background" />
        
        <div className="relative z-10 max-w-lg">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 p-2">
            <img src={APP_LOGO} alt="RESBOS Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Run your restaurant on <span className="text-brand-400">Autopilot</span>.
          </h1>
          <ul className="space-y-4 text-lg text-slate-300">
            <li className="flex items-center"><CheckCircle className="text-brand-400 mr-3" /> AI-Powered Sales Forecasting</li>
            <li className="flex items-center"><CheckCircle className="text-brand-400 mr-3" /> Offline-First POS System</li>
            <li className="flex items-center"><CheckCircle className="text-brand-400 mr-3" /> Advanced Inventory Management</li>
            <li className="flex items-center"><CheckCircle className="text-brand-400 mr-3" /> Multi-Outlet & Franchise Support</li>
          </ul>
        </div>
      </div>

      {/* Right: Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-900">
        <div className="w-full max-w-md">
            {/* Steps Indicator */}
            <div className="flex items-center space-x-2 mb-8">
                <div className={`h-2 rounded-full flex-1 transition-all ${step >= 1 ? 'bg-brand-600' : 'bg-slate-700'}`}></div>
                <div className={`h-2 rounded-full flex-1 transition-all ${step >= 2 ? 'bg-brand-600' : 'bg-slate-700'}`}></div>
            </div>

          <h2 className="text-3xl font-bold text-white mb-2">Create Enterprise Account</h2>
          <p className="text-slate-400 mb-8">Start your 14-day free trial. No credit card required.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 ? (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      required
                      autoFocus
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Work Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                      type="email"
                      placeholder="john@restaurant.com"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      required
                    />
                  </div>
                </div>
                 <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                      type="password"
                      placeholder="Create a strong password"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      required
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                 <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Restaurant / Business Name</label>
                  <div className="relative">
                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                      type="text"
                      placeholder="Tasty Bites Pvt Ltd"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      required
                      autoFocus
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Business Type</label>
                        <select className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                            <option>Dine-in Restaurant</option>
                            <option>Cloud Kitchen</option>
                            <option>QSR / Fast Food</option>
                            <option>Cafe / Bakery</option>
                            <option>Food Truck</option>
                        </select>
                    </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Outlets</label>
                         <input
                            type="number"
                            min="1"
                            defaultValue="1"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Country</label>
                  <select className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>UAE</option>
                    <option>Singapore</option>
                  </select>
                </div>
              </div>
            )}

            <div className="pt-4 flex space-x-3">
              {step > 1 && (
                 <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="flex-none px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
                 >
                    <ArrowLeft size={20} />
                 </button>
              )}
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    {step === 1 ? 'Next Step' : 'Launch Dashboard'} <ArrowRight size={20} className="ml-2" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm">
              Already have an account?{' '}
              <button onClick={() => onNavigate(View.LOGIN)} className="text-brand-400 hover:text-brand-300 font-bold ml-1">
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Mail, Lock, Smartphone, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { View } from '../../types';
import { APP_LOGO } from '../../constants';

interface LoginProps {
  onLogin: () => void;
  onNavigate: (view: View) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onNavigate }) => {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative z-10 animate-fade-in-up">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/30 mb-4 p-2 border border-white/10">
            <img src={APP_LOGO} alt="RESBOS Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400">Sign in to your RESBOS dashboard</p>
        </div>

        {/* Auth Method Toggle */}
        <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
          <button
            onClick={() => setMethod('email')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              method === 'email' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Email
          </button>
          <button
            onClick={() => setMethod('phone')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              method === 'phone' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Mobile & OTP
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {method === 'email' ? (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input
                    type="email"
                    placeholder="owner@restaurant.com"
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
                    placeholder="••••••••"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    required
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Mobile Number</label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                  required
                />
              </div>
              <p className="text-xs text-slate-500">We'll send you a 6-digit OTP for verification.</p>
            </div>
          )}

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-slate-400 cursor-pointer hover:text-slate-300">
              <input type="checkbox" className="mr-2 rounded bg-slate-800 border-slate-700 text-brand-500 focus:ring-brand-500" />
              Remember me
            </label>
            <button type="button" className="text-brand-400 hover:text-brand-300 font-medium">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-6"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Sign In <ArrowRight size={20} className="ml-2" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-slate-400 text-sm">
            New to RESBOS?{' '}
            <button onClick={() => onNavigate(View.SIGNUP)} className="text-brand-400 hover:text-brand-300 font-bold ml-1">
              Start Free Trial
            </button>
          </p>
        </div>
        
        <div className="mt-6 flex justify-center space-x-4 text-slate-600">
            <div className="flex items-center text-xs" title="Enterprise Grade Security">
                <ShieldCheck size={14} className="mr-1" /> Secure
            </div>
             <div className="flex items-center text-xs" title="Role Based Access Control">
                <UserCheck size={14} className="mr-1" /> RBAC
            </div>
        </div>
      </div>
    </div>
  );
};
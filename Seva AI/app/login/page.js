"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useActivity } from '@/context/ActivityContext';

export default function LoginPage() {
  const [phone, setPhone] = useState('7386028633');
  const [password, setPassword] = useState('123456');
  const { login } = useActivity();
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Strict credential check
    if (phone === '7386028633' && password === '123456') {
      login();
      router.replace('/');
    } else {
      alert("Invalid credentials! Please use Phone: 7386028633 and Password: 123456");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://www.pexels.com/download/video/32682250/" type="video/mp4" />
      </video>
      
      {/* Dark Overlay for Video */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-[#1e293b]/70 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-wide">Vaidhya Saradhi</h1>
          <p className="text-slate-300">Welcome back. Please sign in.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-900/50 text-white rounded-xl p-4 border border-slate-600 focus:outline-none focus:border-brand-blue transition-colors"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900/50 text-white rounded-xl p-4 border border-slate-600 focus:outline-none focus:border-brand-blue transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-4 px-6 bg-brand-blue hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
          >
            Sign In
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400 hover:text-white cursor-pointer transition-colors">Forgot Password?</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useActivity } from '@/context/ActivityContext';

export default function Navbar() {
  const pathname = usePathname();
  const { profileImage } = useActivity();

  if (pathname === '/login') {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="w-full px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-white tracking-wide">
              Vaidhya Saradhi
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="flex items-baseline space-x-6">
              <Link href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                AI Assistant
              </Link>
              <Link href="/diagnostic-tests" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Diagnostic Tests
              </Link>
              <Link href="/consult-doctor" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Consult a Doctor
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* User Profile */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <Link href="/profile" title="Srihas">
                <button className="flex max-w-xs items-center rounded-full bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-800 transition-transform hover:scale-105">
                  <span className="sr-only">Go to Profile</span>
                  <img
                    className="h-8 w-8 rounded-full object-cover border border-slate-600"
                    src={profileImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}
                    alt="User Profile"
                  />
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}

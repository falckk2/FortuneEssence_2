'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export default function Header() {
  const { getTotalItems, user, logout } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    // Call logout API
    fetch('/api/auth/logout', { method: 'POST' });
  };

  return (
    <header className="bg-cream-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-bold text-cream-800">
              Fortune Essence
            </div>
            <div className="text-sm text-cream-600 -mt-1">
              Affordable Luxury
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-cream-700 hover:text-cream-900 font-medium transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/shop" 
              className="text-cream-700 hover:text-cream-900 font-medium transition-colors"
            >
              Shop
            </Link>
            <Link 
              href="/cart" 
              className="text-cream-700 hover:text-cream-900 font-medium transition-colors relative"
            >
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-lavender-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-cream-700">
                  Hello, {user.first_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-cream-700 hover:text-cream-900 font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/auth/login"
                  className="text-cream-700 hover:text-cream-900 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/auth/register"
                  className="btn-primary text-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-cream-700 hover:text-cream-900"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-cream-200">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-cream-700 hover:text-cream-900 font-medium">
                Home
              </Link>
              <Link href="/shop" className="text-cream-700 hover:text-cream-900 font-medium">
                Shop
              </Link>
              <Link href="/cart" className="text-cream-700 hover:text-cream-900 font-medium flex items-center">
                Cart
                {getTotalItems() > 0 && (
                  <span className="ml-2 bg-lavender-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </Link>
              {user ? (
                <>
                  <span className="text-cream-700">Hello, {user.first_name}</span>
                  <button
                    onClick={handleLogout}
                    className="text-cream-700 hover:text-cream-900 font-medium text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="text-cream-700 hover:text-cream-900 font-medium">
                    Login
                  </Link>
                  <Link href="/auth/register" className="text-cream-700 hover:text-cream-900 font-medium">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

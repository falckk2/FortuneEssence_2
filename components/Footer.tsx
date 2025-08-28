'use client';

export default function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-cream-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-xl font-bold text-cream-800 mb-2">
              Fortune Essence
            </div>
            <div className="text-sm text-cream-600 mb-4">
              Affordable Luxury
            </div>
            <p className="text-cream-700 text-sm leading-relaxed">
              Premium essential oils and aromatherapy products sourced from the finest fields. 
              Experience nature's best at affordable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-cream-800 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-cream-700 hover:text-cream-900 text-sm transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/shop" className="text-cream-700 hover:text-cream-900 text-sm transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="/about" className="text-cream-700 hover:text-cream-900 text-sm transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-cream-700 hover:text-cream-900 text-sm transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-cream-800 font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-cream-700">
              <p>Email: info@fortuneessence.com</p>
              <p>Phone: (555) 123-4567</p>
              <p>Hours: Mon-Fri 9AM-6PM EST</p>
            </div>
          </div>
        </div>

        <div className="border-t border-cream-200 mt-8 pt-6 text-center">
          <p className="text-cream-600 text-sm">
            © 2025 Fortune Essence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

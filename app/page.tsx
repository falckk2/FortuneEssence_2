'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/lib/store';
import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  image_url: string;
  short_description: string;
}

export default function HomePage() {
  const { addItem } = useCartStore();
  const [activeTab, setActiveTab] = useState('benefits');
  const [quantity, setQuantity] = useState(1);
  const [featuredProduct, setFeaturedProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Fetch featured product
    fetch('/api/products?featured=true&limit=1')
      .then(res => res.json())
      .then(data => {
        if (data.products && data.products.length > 0) {
          setFeaturedProduct(data.products[0]);
        }
      })
      .catch(console.error);
  }, []);

  const handleAddToCart = () => {
    if (featuredProduct) {
      addItem({
        id: featuredProduct.id,
        name: featuredProduct.name,
        price: featuredProduct.price,
        image_url: featuredProduct.image_url,
      }, quantity);
      
      // Show success message (you could add a toast notification here)
      alert('Added to cart!');
    }
  };

  const tabContent = {
    benefits: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-cream-800 mb-4">Why Choose Fortune Essence?</h3>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="text-lavender-500 mr-2">•</span>
            <span className="text-cream-700">100% Pure & Natural Lavender Oil</span>
          </li>
          <li className="flex items-start">
            <span className="text-lavender-500 mr-2">•</span>
            <span className="text-cream-700">Ethically Sourced from Trusted Farms</span>
          </li>
          <li className="flex items-start">
            <span className="text-lavender-500 mr-2">•</span>
            <span className="text-cream-700">Perfect for Aromatherapy, Skincare, and Relaxation</span>
          </li>
        </ul>
      </div>
    ),
    testimonials: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-cream-800 mb-4">What Our Customers Say</h3>
        <div className="space-y-4">
          <blockquote className="border-l-4 border-lavender-400 pl-4">
            <p className="text-cream-700 italic">"The quality is amazing and the price is unbeatable. I use it every night for better sleep."</p>
            <cite className="text-cream-600 text-sm">- Sarah M.</cite>
          </blockquote>
          <blockquote className="border-l-4 border-lavender-400 pl-4">
            <p className="text-cream-700 italic">"Fast shipping and excellent customer service. Will definitely order again!"</p>
            <cite className="text-cream-600 text-sm">- Michael R.</cite>
          </blockquote>
        </div>
      </div>
    ),
    about: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-cream-800 mb-4">About Our Lavender Oil</h3>
        <p className="text-cream-700 leading-relaxed">
          Our premium lavender oil is carefully extracted from the finest lavender flowers, 
          sourced from sustainable farms. Each bottle contains pure, therapeutic-grade oil 
          that captures the essence of nature's most beloved aromatic herb.
        </p>
        <p className="text-cream-700 leading-relaxed">
          Fortune Essence is committed to bringing you the highest quality essential oils 
          at prices that make luxury accessible to everyone.
        </p>
      </div>
    ),
    howToUse: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-cream-800 mb-4">How to Use</h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-cream-800">Aromatherapy</h4>
            <p className="text-cream-700 text-sm">Add 3-5 drops to your diffuser for a calming atmosphere.</p>
          </div>
          <div>
            <h4 className="font-medium text-cream-800">Topical Use</h4>
            <p className="text-cream-700 text-sm">Dilute with carrier oil (1:10 ratio) before applying to skin.</p>
          </div>
          <div>
            <h4 className="font-medium text-cream-800">Bath</h4>
            <p className="text-cream-700 text-sm">Add 5-10 drops to your bath water for a relaxing soak.</p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-beige-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-cream-100 to-beige-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-cream-800 mb-4">
                Fortune Essence
              </h1>
              <p className="text-xl text-cream-600 mb-8">
                Affordable Luxury
              </p>
              <Link href="/shop" className="btn-primary text-lg">
                Shop Essential Oils
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Product Section */}
        {featuredProduct && (
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Product Image */}
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
                    {featuredProduct.image_url ? (
                      <Image
                        src={featuredProduct.image_url}
                        alt={featuredProduct.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-4xl">🌿</span>
                          </div>
                          <p className="text-gray-600">Lavender Landscape</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <h2 className="text-3xl font-bold text-lavender-600 mb-4">
                    {featuredProduct.name}
                  </h2>
                  
                  <p className="text-cream-700 mb-8 leading-relaxed">
                    {featuredProduct.short_description || 
                     "Experience the calming and rejuvenating effects of our premium lavender oil. Sourced from the finest fields, Fortune Essence brings you nature's best at an affordable price."}
                  </p>

                  {/* Tabs */}
                  <div className="mb-8">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {Object.keys(tabContent).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                            activeTab === tab
                              ? 'bg-cream-500 text-white'
                              : 'bg-beige-200 text-beige-800 hover:bg-beige-300'
                          }`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1).replace(/([A-Z])/g, ' $1')}
                        </button>
                      ))}
                    </div>
                    
                    <div className="bg-beige-50 rounded-lg p-6">
                      {tabContent[activeTab as keyof typeof tabContent]}
                    </div>
                  </div>

                  {/* Purchase Section */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-beige-300 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 text-cream-700 hover:bg-beige-100"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 border-x border-beige-300">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-2 text-cream-700 hover:bg-beige-100"
                      >
                        +
                      </button>
                    </div>
                    
                    <button
                      onClick={handleAddToCart}
                      className="btn-primary flex-1"
                    >
                      Add to Cart - ${featuredProduct.price.toFixed(2)}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="bg-cream-100 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-cream-800 mb-4">
              Ready to Experience Nature's Best?
            </h2>
            <p className="text-cream-700 mb-8 text-lg">
              Discover our full collection of premium essential oils and aromatherapy products.
            </p>
            <Link href="/shop" className="btn-primary text-lg">
              Explore All Products
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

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
  compare_price?: number;
  image_url: string;
  short_description: string;
  category_name: string;
  quantity: number;
}

export default function ShopPage() {
  const { addItem } = useCartStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const url = selectedCategory === 'all' 
        ? '/api/products' 
        : `/api/products?category=${selectedCategory}`;
      
      const response = await fetch(url);
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
    });
    
    // Show success feedback
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-beige-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-cream-800 mb-4">
            Shop Essential Oils
          </h1>
          <p className="text-cream-700 text-lg max-w-2xl mx-auto">
            Discover our premium collection of essential oils and aromatherapy products, 
            carefully sourced for quality and affordability.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-cream-500 text-white'
                  : 'bg-beige-200 text-beige-800 hover:bg-beige-300'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setSelectedCategory('essential-oils')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'essential-oils'
                  ? 'bg-cream-500 text-white'
                  : 'bg-beige-200 text-beige-800 hover:bg-beige-300'
              }`}
            >
              Essential Oils
            </button>
            <button
              onClick={() => setSelectedCategory('carrier-oils')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'carrier-oils'
                  ? 'bg-cream-500 text-white'
                  : 'bg-beige-200 text-beige-800 hover:bg-beige-300'
              }`}
            >
              Carrier Oils
            </button>
            <button
              onClick={() => setSelectedCategory('diffusers')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'diffusers'
                  ? 'bg-cream-500 text-white'
                  : 'bg-beige-200 text-beige-800 hover:bg-beige-300'
              }`}
            >
              Diffusers
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cream-600"></div>
            <p className="mt-4 text-cream-700">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-cream-700 text-lg">No products found in this category.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 btn-secondary"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="card group hover:shadow-lg transition-shadow">
                {/* Product Image */}
                <div className="aspect-square mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
                  {product.image_url ? (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-2xl">🌿</span>
                        </div>
                        <p className="text-gray-500 text-sm">{product.name}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-cream-800 group-hover:text-lavender-600 transition-colors">
                      <Link href={`/products/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-cream-600 text-sm">{product.category_name}</p>
                  </div>

                  {product.short_description && (
                    <p className="text-cream-700 text-sm line-clamp-2">
                      {product.short_description}
                    </p>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-cream-800">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.compare_price && product.compare_price > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.compare_price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    
                    {product.quantity === 0 && (
                      <span className="text-red-500 text-sm font-medium">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={product.quantity === 0}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      product.quantity === 0
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-cream-500 hover:bg-cream-600 text-white'
                    }`}
                  >
                    {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State for New Store */}
        {!loading && products.length === 0 && selectedCategory === 'all' && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-cream-400 to-cream-600 rounded-full flex items-center justify-center">
                <span className="text-white text-4xl">🌿</span>
              </div>
              <h2 className="text-2xl font-bold text-cream-800 mb-4">
                Coming Soon!
              </h2>
              <p className="text-cream-700 mb-6">
                We're currently setting up our product catalog. Our premium lavender oil 
                and other essential oils will be available soon.
              </p>
              <div className="space-y-3 text-sm text-cream-600">
                <p>• 100% Pure & Natural Essential Oils</p>
                <p>• Ethically Sourced from Trusted Farms</p>
                <p>• Affordable Luxury for Everyone</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

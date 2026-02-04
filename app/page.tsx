'use client';

import { useEffect, useState } from 'react';

interface Product {
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    category: string;
    imageUrl: string | null;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            const data = await response.json();
            if (data.success) {
                setProducts(data.data);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId: string) => {
        try {
            const response = await fetch('/api/cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId, quantity: 1 }),
            });

            const data = await response.json();
            if (data.success) {
                setMessage('✨ Added to cart!');
                setTimeout(() => setMessage(''), 3000);
            }
        } catch (error) {
            setMessage('❌ Error adding to cart');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="spinner mx-auto mb-4"></div>
                    <p className="text-xl font-semibold text-white">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="py-8">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold mb-4 text-white drop-shadow-lg">
                    Discover Amazing Products
                </h1>
                <p className="text-xl text-white/90">Shop the latest and greatest items!</p>
            </div>

            {message && (
                <div className="fixed top-24 right-8 z-50 bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-4 rounded-2xl shadow-2xl font-bold text-lg animate-pulse">
                    {message}
                </div>
            )}

            {products.length === 0 ? (
                <div className="text-center py-20">
                    <div className="card max-w-md mx-auto">
                        <p className="text-3xl mb-6">📦</p>
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">No Products Yet!</h2>
                        <p className="text-gray-600 mb-6">Start by adding some products in the admin panel.</p>
                        <a href="/admin" className="btn-primary inline-block">
                            ➕ Add Products
                        </a>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            {/* Product Image */}
                            <div className="relative overflow-hidden h-64 bg-gradient-to-br from-purple-100 to-pink-100">
                                <img
                                    src={product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className="badge">{product.category}</span>
                                </div>
                                {product.stock < 10 && product.stock > 0 && (
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                            🔥 Only {product.stock} left!
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800 line-clamp-1">
                                    {product.name}
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                                    {product.description || 'No description available'}
                                </p>

                                {/* Price and Stock */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className="price-tag">
                                        ${product.price.toFixed(2)}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-600">
                                        📦 Stock: {product.stock}
                                    </span>
                                </div>

                                <button
                                    onClick={() => addToCart(product.id)}
                                    disabled={product.stock === 0}
                                    className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${product.stock === 0
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'btn-primary'
                                        }`}
                                >
                                    {product.stock === 0 ? '❌ Out of Stock' : '🛒 Add to Cart'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Call to Action */}
            {products.length > 0 && (
                <div className="text-center mt-16">
                    <div className="card max-w-2xl mx-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        <h2 className="text-3xl font-bold mb-4">🎉 Love what you see?</h2>
                        <p className="text-xl mb-6">Check out your cart and complete your order!</p>
                        <a href="/cart" className="btn-secondary inline-block bg-white text-purple-600 hover:bg-gray-100">
                            View Cart 🛒
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}

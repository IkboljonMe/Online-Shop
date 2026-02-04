'use client';

import { useState } from 'react';

const DEFAULT_IMAGES = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
];

export default function AdminPage() {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        imageUrl: DEFAULT_IMAGES[0],
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys'];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    stock: parseInt(formData.stock),
                }),
            });

            const data = await response.json();

            if (data.success) {
                setMessage('✅ Product created successfully!');
                setFormData({
                    name: '',
                    description: '',
                    price: '',
                    stock: '',
                    category: '',
                    imageUrl: DEFAULT_IMAGES[0],
                });
            } else {
                setMessage('❌ Error: ' + (data.error || 'Failed to create product'));
            }
        } catch (error) {
            setMessage('❌ Error creating product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        🎨 Admin Panel
                    </h1>
                    <p className="text-xl text-white font-semibold">Add New Products to Your Store</p>
                </div>

                <div className="card max-w-2xl mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                📦 Product Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="input"
                                placeholder="Enter product name"
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                📝 Description
                            </label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="input"
                                rows={3}
                                placeholder="Describe your product"
                            />
                        </div>

                        {/* Price and Stock */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    💰 Price ($)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="input"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    📊 Stock
                                </label>
                                <input
                                    type="number"
                                    value={formData.stock}
                                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    className="input"
                                    placeholder="0"
                                    required
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                🏷️ Category
                            </label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="input"
                                required
                            >
                                <option value="">Select a category</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Image Selection */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                🖼️ Product Image
                            </label>
                            <div className="grid grid-cols-3 gap-3 mb-3">
                                {DEFAULT_IMAGES.map((img, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setFormData({ ...formData, imageUrl: img })}
                                        className={`cursor-pointer rounded-lg overflow-hidden border-4 transition-all ${formData.imageUrl === img
                                                ? 'border-purple-500 scale-105'
                                                : 'border-transparent hover:border-gray-300'
                                            }`}
                                    >
                                        <img src={img} alt={`Option ${idx + 1}`} className="w-full h-24 object-cover" />
                                    </div>
                                ))}
                            </div>
                            <input
                                type="url"
                                value={formData.imageUrl}
                                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                className="input"
                                placeholder="Or paste custom image URL"
                            />
                        </div>

                        {/* Preview */}
                        {formData.imageUrl && (
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                                <p className="text-sm font-bold text-gray-700 mb-2">Preview:</p>
                                <img
                                    src={formData.imageUrl}
                                    alt="Preview"
                                    className="w-full h-48 object-cover rounded-lg"
                                />
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary text-lg py-4"
                        >
                            {loading ? '⏳ Creating...' : '✨ Create Product'}
                        </button>

                        {/* Message */}
                        {message && (
                            <div
                                className={`p-4 rounded-lg text-center font-bold ${message.includes('✅')
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                    }`}
                            >
                                {message}
                            </div>
                        )}
                    </form>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 text-center">
                    <a href="/" className="btn-secondary inline-block">
                        🏠 Back to Store
                    </a>
                </div>
            </div>
        </div>
    );
}

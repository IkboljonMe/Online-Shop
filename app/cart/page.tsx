'use client';

import { useEffect, useState } from 'react';
import { CartItem } from '@/types';

export default function CartPage() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [orderSuccess, setOrderSuccess] = useState(false);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await fetch('/api/cart');
            const data = await response.json();
            if (data.success) {
                setCartItems(data.data.items);
                setTotal(data.data.total);
            }
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const removeItem = async (id: string) => {
        try {
            const response = await fetch(`/api/cart/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchCart();
            }
        } catch (error) {
            console.error('Error removing item:', error);
        }
    };

    const updateQuantity = async (id: string, quantity: number) => {
        if (quantity < 1) return;

        try {
            const response = await fetch(`/api/cart/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity })
            });

            if (response.ok) {
                fetchCart();
            }
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const placeOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!customerName || !customerEmail) {
            alert('Please fill in all fields');
            return;
        }

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customerName, customerEmail })
            });

            const data = await response.json();
            if (data.success) {
                setOrderSuccess(true);
                setCartItems([]);
                setTotal(0);
                setCustomerName('');
                setCustomerEmail('');
            } else {
                alert(data.error || 'Failed to place order');
            }
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order');
        }
    };

    if (loading) {
        return <div className="text-center py-12">Loading cart...</div>;
    }

    if (orderSuccess) {
        return (
            <div className="max-w-2xl mx-auto text-center py-12">
                <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-8 rounded-lg">
                    <h2 className="text-3xl font-bold mb-4">✓ Order Placed Successfully!</h2>
                    <p className="mb-6">Thank you for your order. We&apos;ll send a confirmation email shortly.</p>
                    <a href="/" className="btn-primary inline-block">Continue Shopping</a>
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
                    <a href="/" className="btn-primary inline-block">Start Shopping</a>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="card flex gap-4">
                                <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                    {item.product?.imageUrl ? (
                                        <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover rounded-lg" />
                                    ) : (
                                        <span className="text-gray-400 text-2xl">📦</span>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.product?.name}</h3>
                                    <p className="text-gray-600 text-sm mb-2">{item.product?.description}</p>
                                    <p className="text-blue-600 font-bold">${item.product?.price.toFixed(2)}</p>
                                </div>

                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-600 hover:text-red-800 text-sm"
                                    >
                                        Remove
                                    </button>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                                        >
                                            -
                                        </button>
                                        <span className="w-12 text-center font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="card sticky top-4">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                            <div className="border-t border-b border-gray-200 py-4 mb-4">
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span className="text-blue-600">${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <form onSubmit={placeOrder} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={customerName}
                                        onChange={(e) => setCustomerName(e.target.value)}
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={customerEmail}
                                        onChange={(e) => setCustomerEmail(e.target.value)}
                                        className="input"
                                        required
                                    />
                                </div>

                                <button type="submit" className="w-full btn-primary">
                                    Place Order
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

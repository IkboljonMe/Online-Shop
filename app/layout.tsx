import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: '🛍️ Online Shop - Modern E-Commerce',
    description: 'Beautiful modern e-commerce platform',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <nav className="sticky top-0 z-50">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="text-3xl font-bold text-gradient">
                                🛍️ Online Shop
                            </Link>
                            <div className="flex gap-6">
                                <Link href="/" className="text-gray-700 hover:text-blue-600 font-semibold transition-colors">
                                    🏠 Products
                                </Link>
                                <Link href="/cart" className="text-gray-700 hover:text-blue-600 font-semibold transition-colors">
                                    🛒 Cart
                                </Link>
                                <Link href="/orders" className="text-gray-700 hover:text-blue-600 font-semibold transition-colors">
                                    📦 Orders
                                </Link>
                                <Link href="/admin" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                                    ⚙️ Admin
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
                    {children}
                </main>
                <footer>
                    <div className="container mx-auto px-4 py-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="text-xl font-bold text-gradient mb-4">🛍️ Online Shop</h3>
                                <p className="text-gray-600">Your one-stop destination for quality products at great prices.</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
                                <ul className="space-y-2">
                                    <li><Link href="/" className="text-gray-600 hover:text-blue-600">Products</Link></li>
                                    <li><Link href="/cart" className="text-gray-600 hover:text-blue-600">Shopping Cart</Link></li>
                                    <li><Link href="/orders" className="text-gray-600 hover:text-blue-600">My Orders</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
                                <ul className="space-y-2 text-gray-600">
                                    <li>📧 support@onlineshop.com</li>
                                    <li>📱 +1 (555) 123-4567</li>
                                    <li>📍 123 E-Commerce St, Web City</li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-gray-600">
                            <p>&copy; {new Date().getFullYear()} Online Shop. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}

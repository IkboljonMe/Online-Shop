import prisma from '@/lib/db';
import { CartItem } from '@/types';

/**
 * Cart Service Layer
 * Handles shopping cart business logic
 */

export class CartService {
    /**
     * Get all cart items for a session
     */
    static async getCartItems(sessionId: string): Promise<CartItem[]> {
        return await prisma.cartItem.findMany({
            where: { sessionId },
            include: { product: true }
        });
    }

    /**
     * Add item to cart
     */
    static async addToCart(
        sessionId: string,
        productId: string,
        quantity: number = 1
    ): Promise<CartItem> {
        // Check if item already exists in cart
        const existingItem = await prisma.cartItem.findFirst({
            where: { sessionId, productId }
        });

        if (existingItem) {
            // Update quantity
            return await prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: existingItem.quantity + quantity },
                include: { product: true }
            });
        }

        // Create new cart item
        return await prisma.cartItem.create({
            data: {
                sessionId,
                productId,
                quantity
            },
            include: { product: true }
        });
    }

    /**
     * Update cart item quantity
     */
    static async updateCartItem(id: string, quantity: number): Promise<CartItem> {
        return await prisma.cartItem.update({
            where: { id },
            data: { quantity },
            include: { product: true }
        });
    }

    /**
     * Remove item from cart
     */
    static async removeFromCart(id: string): Promise<void> {
        await prisma.cartItem.delete({
            where: { id }
        });
    }

    /**
     * Clear entire cart for a session
     */
    static async clearCart(sessionId: string): Promise<void> {
        await prisma.cartItem.deleteMany({
            where: { sessionId }
        });
    }

    /**
     * Calculate cart total
     */
    static async calculateTotal(sessionId: string): Promise<number> {
        const items = await this.getCartItems(sessionId);
        return items.reduce((total, item) => {
            return total + (item.product?.price || 0) * item.quantity;
        }, 0);
    }
}

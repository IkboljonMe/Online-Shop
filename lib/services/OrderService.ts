import prisma from '@/lib/db';
import { Order, OrderStatus } from '@/types';
import { ProductService } from './ProductService';
import { CartService } from './CartService';

/**
 * Order Service Layer
 * Handles order processing business logic
 */

export class OrderService {
    /**
     * Create order from cart
     */
    static async createOrderFromCart(
        sessionId: string,
        customerName: string,
        customerEmail: string
    ): Promise<Order> {
        const cartItems = await CartService.getCartItems(sessionId);

        if (cartItems.length === 0) {
            throw new Error('Cart is empty');
        }

        // Validate stock availability
        for (const item of cartItems) {
            const hasStock = await ProductService.checkStock(item.productId, item.quantity);
            if (!hasStock) {
                throw new Error(`Insufficient stock for product: ${item.product?.name}`);
            }
        }

        // Calculate total
        const totalAmount = await CartService.calculateTotal(sessionId);

        // Create order with items
        const order = await prisma.order.create({
            data: {
                customerName,
                customerEmail,
                totalAmount,
                status: 'PENDING',
                items: {
                    create: cartItems.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.product?.price || 0
                    }))
                }
            },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });

        // Decrease stock for each product
        for (const item of cartItems) {
            await ProductService.decreaseStock(item.productId, item.quantity);
        }

        // Clear cart
        await CartService.clearCart(sessionId);

        return order;
    }

    /**
     * Get all orders
     */
    static async getAllOrders(): Promise<Order[]> {
        return await prisma.order.findMany({
            include: {
                items: {
                    include: { product: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Get order by ID
     */
    static async getOrderById(id: string): Promise<Order | null> {
        return await prisma.order.findUnique({
            where: { id },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });
    }

    /**
     * Update order status
     */
    static async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
        return await prisma.order.update({
            where: { id },
            data: { status },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });
    }

    /**
     * Get orders by email
     */
    static async getOrdersByEmail(email: string): Promise<Order[]> {
        return await prisma.order.findMany({
            where: { customerEmail: email },
            include: {
                items: {
                    include: { product: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
}

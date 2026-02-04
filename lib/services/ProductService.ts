import prisma from '@/lib/db';
import { Product, ProductInput } from '@/types';

/**
 * Product Service Layer
 * Implements Layered Architecture pattern
 * Separates business logic from API routes
 */

export class ProductService {
    /**
     * Get all products
     */
    static async getAllProducts(): Promise<Product[]> {
        return await prisma.product.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Get product by ID
     */
    static async getProductById(id: string): Promise<Product | null> {
        return await prisma.product.findUnique({
            where: { id }
        });
    }

    /**
     * Create a new product
     */
    static async createProduct(data: ProductInput): Promise<Product> {
        return await prisma.product.create({
            data: {
                name: data.name,
                description: data.description || null,
                price: data.price,
                stock: data.stock,
                category: data.category,
                imageUrl: data.imageUrl || null
            }
        });
    }

    /**
     * Update product
     */
    static async updateProduct(id: string, data: Partial<ProductInput>): Promise<Product> {
        return await prisma.product.update({
            where: { id },
            data
        });
    }

    /**
     * Delete product
     */
    static async deleteProduct(id: string): Promise<Product> {
        return await prisma.product.delete({
            where: { id }
        });
    }

    /**
     * Search products by category
     */
    static async getProductsByCategory(category: string): Promise<Product[]> {
        return await prisma.product.findMany({
            where: { category },
            orderBy: { name: 'asc' }
        });
    }

    /**
     * Check if product has sufficient stock
     */
    static async checkStock(id: string, quantity: number): Promise<boolean> {
        const product = await this.getProductById(id);
        return product ? product.stock >= quantity : false;
    }

    /**
     * Decrease product stock
     */
    static async decreaseStock(id: string, quantity: number): Promise<void> {
        const product = await this.getProductById(id);
        if (!product) {
            throw new Error('Product not found');
        }
        if (product.stock < quantity) {
            throw new Error('Insufficient stock');
        }

        await prisma.product.update({
            where: { id },
            data: { stock: product.stock - quantity }
        });
    }
}

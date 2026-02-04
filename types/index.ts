// Type Definitions for the Online Shop System
// Using Prisma-generated types for database models

import { Product as PrismaProduct, CartItem as PrismaCartItem, Order as PrismaOrder, OrderItem as PrismaOrderItem, OrderStatus as PrismaOrderStatus } from '@prisma/client';

export type Product = PrismaProduct;
export type CartItem = PrismaCartItem & {
    product?: Product;
};
export type Order = PrismaOrder & {
    items?: OrderItem[];
};
export type OrderItem = PrismaOrderItem & {
    product?: Product;
};
export type OrderStatus = PrismaOrderStatus;

// Re-export OrderStatus enum values
export { OrderStatus as OrderStatusEnum } from '@prisma/client';

// Helper constant for runtime validation
export const ORDER_STATUS_VALUES = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

// Product Creation Types (for Factory Pattern)
export interface ProductInput {
    name: string;
    description?: string;
    price: number;
    stock: number;
    category: string;
    imageUrl?: string;
}

export enum ProductType {
    PHYSICAL = 'PHYSICAL',
    DIGITAL = 'DIGITAL'
}

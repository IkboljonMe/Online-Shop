import { ProductInput, ProductType } from '@/types';

/**
 * Factory Pattern Implementation
 * Creates different types of products based on the product type
 * Demonstrates the Factory design pattern requirement
 */

// Base Product Interface
interface IProduct {
    validate(): boolean;
    calculateShipping(): number;
}

// Physical Product Class
class PhysicalProduct implements IProduct {
    constructor(private data: ProductInput) { }

    validate(): boolean {
        // Physical products must have stock
        return this.data.stock >= 0;
    }

    calculateShipping(): number {
        // Physical products have shipping costs
        return 9.99;
    }

    getData(): ProductInput {
        return this.data;
    }
}

// Digital Product Class
class DigitalProduct implements IProduct {
    constructor(private data: ProductInput) { }

    validate(): boolean {
        // Digital products don't need stock tracking
        return true;
    }

    calculateShipping(): number {
        // Digital products have no shipping
        return 0;
    }

    getData(): ProductInput {
        return { ...this.data, stock: 999999 }; // Unlimited stock for digital
    }
}

/**
 * Product Factory
 * Factory class that creates appropriate product instances
 */
export class ProductFactory {
    /**
     * Creates a product based on the specified type
     * @param type - The type of product to create
     * @param data - Product data
     * @returns Product instance
     */
    static createProduct(type: ProductType, data: ProductInput): IProduct {
        switch (type) {
            case ProductType.PHYSICAL:
                return new PhysicalProduct(data);
            case ProductType.DIGITAL:
                return new DigitalProduct(data);
            default:
                throw new Error(`Unknown product type: ${type}`);
        }
    }

    /**
     * Validates and prepares product data for database insertion
     * @param type - Product type
     * @param data - Product input data
     * @returns Validated product data
     */
    static prepareProductData(type: ProductType, data: ProductInput): ProductInput {
        const product = this.createProduct(type, data);

        if (!product.validate()) {
            throw new Error('Product validation failed');
        }

        return type === ProductType.DIGITAL
            ? (product as DigitalProduct).getData()
            : (product as PhysicalProduct).getData();
    }
}

export { PhysicalProduct, DigitalProduct };
export type { IProduct };

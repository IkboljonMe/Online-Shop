import { ProductFactory } from '@/lib/factories/ProductFactory';
import { ProductType } from '@/types';

describe('ProductFactory', () => {
    describe('createProduct', () => {
        it('should create a physical product', () => {
            const productData = {
                name: 'Test Laptop',
                description: 'A test laptop',
                price: 999.99,
                stock: 10,
                category: 'Electronics'
            };

            const product = ProductFactory.createProduct(ProductType.PHYSICAL, productData);
            expect(product).toBeDefined();
            expect(product.validate()).toBe(true);
            expect(product.calculateShipping()).toBe(9.99);
        });

        it('should create a digital product', () => {
            const productData = {
                name: 'Test Software',
                description: 'A test software',
                price: 49.99,
                stock: 0,
                category: 'Software'
            };

            const product = ProductFactory.createProduct(ProductType.DIGITAL, productData);
            expect(product).toBeDefined();
            expect(product.validate()).toBe(true);
            expect(product.calculateShipping()).toBe(0);
        });

        it('should throw error for unknown product type', () => {
            const productData = {
                name: 'Test Product',
                price: 99.99,
                stock: 5,
                category: 'Test'
            };

            expect(() => {
                ProductFactory.createProduct('UNKNOWN' as ProductType, productData);
            }).toThrow('Unknown product type');
        });
    });

    describe('prepareProductData', () => {
        it('should prepare physical product data', () => {
            const productData = {
                name: 'Test Product',
                price: 99.99,
                stock: 5,
                category: 'Test'
            };

            const prepared = ProductFactory.prepareProductData(ProductType.PHYSICAL, productData);
            expect(prepared.stock).toBe(5);
        });

        it('should prepare digital product data with unlimited stock', () => {
            const productData = {
                name: 'Test Software',
                price: 49.99,
                stock: 0,
                category: 'Software'
            };

            const prepared = ProductFactory.prepareProductData(ProductType.DIGITAL, productData);
            expect(prepared.stock).toBe(999999);
        });

        it('should throw error for invalid product data', () => {
            const productData = {
                name: 'Test Product',
                price: 99.99,
                stock: -1, // Invalid stock
                category: 'Test'
            };

            expect(() => {
                ProductFactory.prepareProductData(ProductType.PHYSICAL, productData);
            }).toThrow('Product validation failed');
        });
    });
});

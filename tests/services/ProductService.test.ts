import { ProductService } from '@/lib/services/ProductService';
import prisma from '@/lib/db';

// Mock Prisma
jest.mock('@/lib/db', () => ({
    __esModule: true,
    default: {
        product: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        },
    },
}));

describe('ProductService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllProducts', () => {
        it('should return all products', async () => {
            const mockProducts = [
                { id: '1', name: 'Product 1', price: 99.99, stock: 10, category: 'Test' },
                { id: '2', name: 'Product 2', price: 49.99, stock: 5, category: 'Test' },
            ];

            (prisma.product.findMany as jest.Mock).mockResolvedValue(mockProducts);

            const products = await ProductService.getAllProducts();

            expect(products).toEqual(mockProducts);
            expect(prisma.product.findMany).toHaveBeenCalledWith({
                orderBy: { createdAt: 'desc' }
            });
        });
    });

    describe('getProductById', () => {
        it('should return a product by ID', async () => {
            const mockProduct = { id: '1', name: 'Product 1', price: 99.99 };

            (prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);

            const product = await ProductService.getProductById('1');

            expect(product).toEqual(mockProduct);
            expect(prisma.product.findUnique).toHaveBeenCalledWith({
                where: { id: '1' }
            });
        });

        it('should return null if product not found', async () => {
            (prisma.product.findUnique as jest.Mock).mockResolvedValue(null);

            const product = await ProductService.getProductById('999');

            expect(product).toBeNull();
        });
    });

    describe('createProduct', () => {
        it('should create a new product', async () => {
            const productData = {
                name: 'New Product',
                price: 199.99,
                stock: 20,
                category: 'Electronics'
            };

            const mockCreatedProduct = { id: '1', ...productData };

            (prisma.product.create as jest.Mock).mockResolvedValue(mockCreatedProduct);

            const product = await ProductService.createProduct(productData);

            expect(product).toEqual(mockCreatedProduct);
            expect(prisma.product.create).toHaveBeenCalled();
        });
    });

    describe('checkStock', () => {
        it('should return true if sufficient stock', async () => {
            const mockProduct = { id: '1', name: 'Product', stock: 10 };

            (prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);

            const hasStock = await ProductService.checkStock('1', 5);

            expect(hasStock).toBe(true);
        });

        it('should return false if insufficient stock', async () => {
            const mockProduct = { id: '1', name: 'Product', stock: 3 };

            (prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);

            const hasStock = await ProductService.checkStock('1', 5);

            expect(hasStock).toBe(false);
        });

        it('should return false if product not found', async () => {
            (prisma.product.findUnique as jest.Mock).mockResolvedValue(null);

            const hasStock = await ProductService.checkStock('999', 1);

            expect(hasStock).toBe(false);
        });
    });

    describe('decreaseStock', () => {
        it('should decrease product stock', async () => {
            const mockProduct = { id: '1', name: 'Product', stock: 10 };

            (prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);
            (prisma.product.update as jest.Mock).mockResolvedValue({ ...mockProduct, stock: 7 });

            await ProductService.decreaseStock('1', 3);

            expect(prisma.product.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: { stock: 7 }
            });
        });

        it('should throw error if product not found', async () => {
            (prisma.product.findUnique as jest.Mock).mockResolvedValue(null);

            await expect(ProductService.decreaseStock('999', 1))
                .rejects.toThrow('Product not found');
        });

        it('should throw error if insufficient stock', async () => {
            const mockProduct = { id: '1', name: 'Product', stock: 2 };

            (prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);

            await expect(ProductService.decreaseStock('1', 5))
                .rejects.toThrow('Insufficient stock');
        });
    });
});

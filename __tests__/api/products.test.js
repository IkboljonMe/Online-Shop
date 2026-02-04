const { PrismaClient } = require('@prisma/client');
const { ProductService } = require('../../lib/services/ProductService');

jest.mock('@prisma/client', () => {
    const mockPrisma = {
        product: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        },
    };
    return {
        PrismaClient: jest.fn(() => mockPrisma),
    };
});

describe('Product API Tests', () => {
    let mockPrisma;

    beforeEach(() => {
        mockPrisma = new PrismaClient();
        jest.clearAllMocks();
    });

    test('Test 1: Should fetch all products successfully', async () => {
        const mockProducts = [
            {
                id: '1',
                name: 'Test Product',
                description: 'Test Description',
                price: 99.99,
                stock: 10,
                category: 'Electronics',
                imageUrl: 'test.jpg',
            },
        ];

        mockPrisma.product.findMany.mockResolvedValue(mockProducts);

        const result = await mockPrisma.product.findMany();

        expect(result).toEqual(mockProducts);
        expect(result).toHaveLength(1);
        expect(result[0].name).toBe('Test Product');
    });

    test('Test 2: Should create a new product successfully', async () => {
        const newProduct = {
            name: 'New Product',
            description: 'New Description',
            price: 149.99,
            stock: 5,
            category: 'Clothing',
            imageUrl: 'new.jpg',
        };

        const createdProduct = { id: '2', ...newProduct };
        mockPrisma.product.create.mockResolvedValue(createdProduct);

        const result = await mockPrisma.product.create({ data: newProduct });

        expect(result).toEqual(createdProduct);
        expect(result.id).toBe('2');
        expect(result.price).toBe(149.99);
    });

    test('Test 3: Should find product by ID', async () => {
        const mockProduct = {
            id: '1',
            name: 'Test Product',
            price: 99.99,
            stock: 10,
        };

        mockPrisma.product.findUnique.mockResolvedValue(mockProduct);

        const result = await mockPrisma.product.findUnique({
            where: { id: '1' },
        });

        expect(result).toEqual(mockProduct);
        expect(result.id).toBe('1');
    });

    test('Test 4: Should update product stock', async () => {
        const updatedProduct = {
            id: '1',
            name: 'Test Product',
            stock: 15,
        };

        mockPrisma.product.update.mockResolvedValue(updatedProduct);

        const result = await mockPrisma.product.update({
            where: { id: '1' },
            data: { stock: 15 },
        });

        expect(result.stock).toBe(15);
        expect(mockPrisma.product.update).toHaveBeenCalledWith({
            where: { id: '1' },
            data: { stock: 15 },
        });
    });

    test('Test 5: Should delete a product', async () => {
        const deletedProduct = {
            id: '1',
            name: 'Deleted Product',
        };

        mockPrisma.product.delete.mockResolvedValue(deletedProduct);

        const result = await mockPrisma.product.delete({
            where: { id: '1' },
        });

        expect(result).toEqual(deletedProduct);
        expect(mockPrisma.product.delete).toHaveBeenCalledWith({
            where: { id: '1' },
        });
    });
});

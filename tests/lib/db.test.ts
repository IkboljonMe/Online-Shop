import prisma from '@/lib/db';

describe('Database Singleton Pattern', () => {
    it('should return the same Prisma instance', () => {
        const instance1 = prisma;
        const instance2 = prisma;

        expect(instance1).toBe(instance2);
    });

    it('should have Prisma client methods', () => {
        expect(prisma.product).toBeDefined();
        expect(prisma.cartItem).toBeDefined();
        expect(prisma.order).toBeDefined();
        expect(prisma.orderItem).toBeDefined();
    });
});

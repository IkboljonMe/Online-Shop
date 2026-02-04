import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/lib/services/ProductService';
import { ProductFactory } from '@/lib/factories/ProductFactory';
import { ProductType, ProductInput } from '@/types';

/**
 * GET /api/products
 * Get all products or filter by category
 */
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get('category');

        const products = category
            ? await ProductService.getProductsByCategory(category)
            : await ProductService.getAllProducts();

        return NextResponse.json({
            success: true,
            data: products
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch products' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/products
 * Create a new product using Factory pattern
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { type = ProductType.PHYSICAL, ...productData } = body;

        // Validate required fields
        if (!productData.name || !productData.price || !productData.category) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Use Factory pattern to prepare product data
        const validatedData = ProductFactory.prepareProductData(
            type as ProductType,
            productData as ProductInput
        );

        // Create product using service layer
        const product = await ProductService.createProduct(validatedData);

        return NextResponse.json(
            { success: true, data: product },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : 'Failed to create product' },
            { status: 500 }
        );
    }
}

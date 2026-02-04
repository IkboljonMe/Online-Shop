import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/lib/services/CartService';
import { cookies } from 'next/headers';

/**
 * Get or create session ID from cookies
 */
function getSessionId(request: NextRequest): string {
    const cookieStore = cookies();
    let sessionId = cookieStore.get('sessionId')?.value;

    if (!sessionId) {
        sessionId = crypto.randomUUID();
    }

    return sessionId;
}

/**
 * GET /api/cart
 * Get all cart items for current session
 */
export async function GET(request: NextRequest) {
    try {
        const sessionId = getSessionId(request);
        const cartItems = await CartService.getCartItems(sessionId);
        const total = await CartService.calculateTotal(sessionId);

        const response = NextResponse.json({
            success: true,
            data: {
                items: cartItems,
                total
            }
        });

        // Set session cookie
        response.cookies.set('sessionId', sessionId, {
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7 // 7 days
        });

        return response;
    } catch (error) {
        console.error('Error fetching cart:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch cart' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/cart
 * Add item to cart
 */
export async function POST(request: NextRequest) {
    try {
        const sessionId = getSessionId(request);
        const body = await request.json();
        const { productId, quantity = 1 } = body;

        if (!productId) {
            return NextResponse.json(
                { success: false, error: 'Product ID is required' },
                { status: 400 }
            );
        }

        const cartItem = await CartService.addToCart(sessionId, productId, quantity);

        const response = NextResponse.json(
            { success: true, data: cartItem },
            { status: 201 }
        );

        // Set session cookie
        response.cookies.set('sessionId', sessionId, {
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7
        });

        return response;
    } catch (error) {
        console.error('Error adding to cart:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to add to cart' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/cart
 * Clear entire cart
 */
export async function DELETE(request: NextRequest) {
    try {
        const sessionId = getSessionId(request);
        await CartService.clearCart(sessionId);

        return NextResponse.json({
            success: true,
            message: 'Cart cleared successfully'
        });
    } catch (error) {
        console.error('Error clearing cart:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to clear cart' },
            { status: 500 }
        );
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/lib/services/CartService';

/**
 * PUT /api/cart/[id]
 * Update cart item quantity
 */
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const { quantity } = body;

        if (!quantity || quantity < 1) {
            return NextResponse.json(
                { success: false, error: 'Valid quantity is required' },
                { status: 400 }
            );
        }

        const cartItem = await CartService.updateCartItem(params.id, quantity);

        return NextResponse.json({
            success: true,
            data: cartItem
        });
    } catch (error) {
        console.error('Error updating cart item:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update cart item' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/cart/[id]
 * Remove item from cart
 */
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await CartService.removeFromCart(params.id);

        return NextResponse.json({
            success: true,
            message: 'Item removed from cart'
        });
    } catch (error) {
        console.error('Error removing cart item:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to remove cart item' },
            { status: 500 }
        );
    }
}

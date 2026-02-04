import { NextRequest, NextResponse } from 'next/server';
import { OrderService } from '@/lib/services/OrderService';
import { cookies } from 'next/headers';

/**
 * GET /api/orders
 * Get all orders or filter by email
 */
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const email = searchParams.get('email');

        const orders = email
            ? await OrderService.getOrdersByEmail(email)
            : await OrderService.getAllOrders();

        return NextResponse.json({
            success: true,
            data: orders
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch orders' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/orders
 * Create order from cart
 */
export async function POST(request: NextRequest) {
    try {
        const cookieStore = cookies();
        const sessionId = cookieStore.get('sessionId')?.value;

        if (!sessionId) {
            return NextResponse.json(
                { success: false, error: 'No active cart session' },
                { status: 400 }
            );
        }

        const body = await request.json();
        const { customerName, customerEmail } = body;

        if (!customerName || !customerEmail) {
            return NextResponse.json(
                { success: false, error: 'Customer name and email are required' },
                { status: 400 }
            );
        }

        const order = await OrderService.createOrderFromCart(
            sessionId,
            customerName,
            customerEmail
        );

        return NextResponse.json(
            { success: true, data: order },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : 'Failed to create order' },
            { status: 500 }
        );
    }
}

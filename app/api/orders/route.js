import { prisma } from "@/lib/db";
import authSeller from "@/middleware/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Update order status > Post request /api/stores/orders
export async function POST(req){
    try {
        const {userId} = getAuth(req)
        const storeId = await authSeller(userId)
        if(!storeId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const {orderId, status} = await req.json()
        if(!orderId) return NextResponse.json({error: 'Order ID is required'}, {status: 400})
        if(!status) return NextResponse.json({error: 'Order status is required'}, {status: 400})

        await prisma.order.update({where: {id: orderId, storeId}, data: {status}})

        return NextResponse.json({message: 'Order status updated successfully'}, {status: 200})
        
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}

// Get all orders of the store > Get request /api/stores/orders
export async function GET(req){
    try {
        const {userId} = getAuth(req)
        const storeId = await authSeller(userId)
        if(!storeId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const orders = await prisma.order.findMany({
            where: {storeId},
            include: {user: true, address: true, orderItems: {include: {product: true}}},
            orderBy: {createdAt: 'desc'}
        })

        return NextResponse.json({orders}, {status:200})

    } catch(error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });

    }
}
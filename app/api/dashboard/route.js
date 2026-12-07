import { prisma } from "@/lib/db";
import authSeller from "@/middleware/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Get store data for seller dashboard > Get request /api/stores/dashboard
export async function GET(req) {
    try {
        const {userId} = getAuth(req)
        const storeId = await authSeller(userId)
        if(!storeId) return NextResponse.json({error: 'Unauthorized'}, {status: 401})

        // Get all orders of this store
        const orders = await prisma.order.findMany({ where: { storeId } })
        
        // Get all products of this store with ratings
        const products = await prisma.product.findMany({where: {storeId}})

        const ratings = await prisma.rating.findMany({where: {productId: {in: products.map((product) => product.id)}}, include: {user: true, product: true}});
        const earnings = orders.reduce((acc, order) => acc + order.total, 0).toFixed(2);

        const dashboardData = {
            totalOrders: orders.length,
            ratings,
            totalEarnings: earnings,
            totalProducts: products.length
        }
        
        return NextResponse.json({dashboardData}, {status: 200})
    }
    catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}
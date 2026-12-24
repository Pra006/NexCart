import { prisma } from "@/lib/db";
import authAdmin from "@/middleware/authAdmin";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Get Dashboard data for admin dashboard > Get request /api/admin/dashboard
export async function GET(req) {
    try {
        const { userId } = getAuth(req);
        const isAdmin = await authAdmin(userId);
        // Logged-in but not a seller
        if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });    

        const orders = await prisma.order.count()
        const stores = await prisma.store.count()
        const products = await prisma.product.count()
        
        const allOrders = await prisma.order.findMany({
            select: {
                createdAt: true,
                total: true,
            }
        })

        let totalRevenue = 0
        allOrders.forEach(order => {
            totalRevenue += order.total
        })

        const dashboardData = {
            orders,
            stores,
            products,
            revenue: totalRevenue.toFixed(2),
            allOrders
        }

        return NextResponse.json({ dashboardData }, { status: 200 });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}    
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import authAdmin from "@/middleware/authAdmin";
import { getAuth } from "@clerk/nextjs/server";

// Toggle store status > Post request /api/stores/toggle
export async function POST(req) {
    try {
        const { userId } = getAuth(req);
        const isAdmin = await authAdmin(userId);
        // Logged-in but not a seller
        if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

        const { storeId } = await req.json();
        if(!storeId) return NextResponse.json({error: 'Store ID is required'}, {status: 400})

        const store = await prisma.store.findUnique({where: {id: storeId}})

        await prisma.store.update({where: {id: storeId}, data: {isActive: !store.isActive}})

        return NextResponse.json({ message: 'Store status updated' }, { status: 200 });

    } catch (error) {
        console.error(error)
        return NextResponse.json({error: 'Something went wrong'}, {status: 500})
    }
}
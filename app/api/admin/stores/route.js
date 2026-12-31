import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import authAdmin from "@/middleware/authAdmin";
import { getAuth } from "@clerk/nextjs/server";

// Get all approved stores > GET req /api/admin/stores
export async function GET(req) {
    try {
        const { userId } = getAuth(req);
        const isAdmin = await authAdmin(userId);
        // Logged-in but not a seller
        if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

        const stores = await prisma.store.findMany({where: {status: 'approved'}, include: {user: true}})

        return NextResponse.json({ stores }, { status: 200 });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
    }
}
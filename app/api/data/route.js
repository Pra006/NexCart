import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

// Get store info with products for user > Get request /api/stores/data
export async function GET(req) {
    try {
        // store username from query params
        const username = req.nextUrl.searchParams.get('username')

        if(!username) return NextResponse.json({error: 'Username is required'}, {status: 400})

        const store = await prisma.store.findUnique({
            where: {username},
            include: {Product: {include: {rating: true}}}
        })

        if(!store) return NextResponse.json({error: 'Store not found'}, {status: 404})

        return NextResponse.json({store}, {status: 200})

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}
import { prisma } from "@/lib/db";
import authSeller from "@/middleware/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req){
    try {
        const {userId} = getAuth(req)
        if(!userId) return NextResponse.json({error: "Unauthorized"}, {status: 401})

        const isSeller = await authSeller(userId)
        // Logged-in but not a seller
        if(!isSeller) return NextResponse.json({error: 'Forbidden'}, {status: 403})

        const store = await prisma.store.findUnique({where: {userId}})

        return NextResponse.json({isSeller: true, store}, {status: 200})
        
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}
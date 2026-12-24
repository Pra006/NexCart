import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

// Create a store > POST req /api/stores/create
export async function POST(req) {
    try {
        const {userId} = getAuth(req)
        if(!userId) return NextResponse.json({error: "Unauthorized"}, {status: 401})

        const {name, username, description, address, logo, email, contact } = await req.json()
 
        if(!name || !username || !description || !address || !logo || !email || !contact) {
            return NextResponse.json({error: "All fields are required"}, {status: 400})
        }

        const existingStore = await prisma.store.findUnique({
            where: {userId}
        })

        if(existingStore){
            return NextResponse.json({status: existingStore.status})
        }

        const existingUsername = await prisma.store.findUnique({
            where: {username: username.toLowerCase()}
        })

        if(existingUsername){
            return NextResponse.json({error: 'Username is already taken'}, {status: 400})
        }

        await prisma.store.create({
            data: {
                userId,
                name,
                username: username.toLowerCase(),
                description,
                address,
                logo,
                email,
                contact,
            }
        })

        return NextResponse.json({message: 'Request to create store has been sent, wait for approval'}, {status: 201})
        
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}

// Check if user has already a store and return its status > GET req /api/stores/create
export async function GET(req) {
    try {
       const {userId} = getAuth(req)
       if(!userId) return NextResponse.json({error: "Unauthorized"}, {status: 401})

        const existingStore = await prisma.store.findUnique({
            where: {userId}
        })

        if(existingStore){
            return NextResponse.json({status: existingStore.status})
        }

        // return null instead of string so if(data.status) works correctly in frontend
        return NextResponse.json({status: null})
    }
    catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}
import { prisma } from "@/lib/db";
import authSeller from "@/middleware/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Create a new product > Post request /api/stores/products
export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    const storeId = await authSeller(userId);
    if (!storeId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

        const {name, price, regularPrice, description, category, images} = await req.json()
        if(!name || !price || !regularPrice || !description || !category || images.length === 0) {
          return NextResponse.json({ error: "All fields are required" },{ status: 400 })
        }
        
        // Create a new product
        await prisma.product.create({
          data: {
            name,
            price,
            regularPrice,
            description,
            category,
            images,
            storeId
          }
        })
        return NextResponse.json({ message: "Product created successfully" }, { status: 201})

  } catch(error) {
        console.error(error)
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}

// Get all products of the seller > Get request /api/stores/products
export async function GET(req) {
  try {
    const { userId } = getAuth(req);
    const storeId = await authSeller(userId);
    if (!storeId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const products = await prisma.product.findMany({where: {storeId}})

    return NextResponse.json({products}, {status: 200})
    
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
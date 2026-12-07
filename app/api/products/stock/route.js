import { getAuth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import authSeller from "@/middleware/authSeller";
import { NextResponse } from "next/server";

// Toggle stock status of a product > Post request /api/stores/products/stock
export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    const storeId = await authSeller(userId);
    const { productId } = await req.json();

    if (!productId)
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 },
      );

    const product = await prisma.product.findFirst({
      where: { id: productId, storeId },
    });

    if (!product)
      return NextResponse.json({ error: "Product not found" }, { status: 404 });

    await prisma.product.update({
      where: { id: productId },
      data: { inStock: !product.inStock },
    });

    return NextResponse.json(
      { message: "Product stock updated" },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

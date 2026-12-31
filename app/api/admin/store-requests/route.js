import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import authAdmin from "@/middleware/authAdmin";
import { getAuth } from "@clerk/nextjs/server";

// Approve a store request > POST req /api/admin/store-requests
export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    const isAdmin = await authAdmin(userId);
    // Logged-in but not a seller
    if (!isAdmin)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { storeId, status } = await req.json();

    if (status === "approved") {
      await prisma.store.update({
        where: { id: storeId },
        data: { status, isActive: true },
      });
      return NextResponse.json(
        { message: "Store request approved" },
        { status: 200 },
      );
    }

    if (status === "rejected") {
      await prisma.store.update({
        where: { id: storeId },
        data: { status, isActive: false },
      });
      return NextResponse.json(
        { message: "Store request rejected" },
        { status: 200 },
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

// Get all store requests > GET req /api/admin/store-requests
export async function GET(req) {
  try {
    const { userId } = getAuth(req);
    const isAdmin = await authAdmin(userId);
    // Logged-in but not a seller
    if (!isAdmin)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const stores = await prisma.store.findMany({
      where: { status: { in: ["pending", "rejected"] } },
      include: { user: true },
    });

    return NextResponse.json({ stores }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

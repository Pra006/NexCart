import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import authAdmin from "../../../middleware/authAdmin";

export async function GET(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const isAdmin = await authAdmin(userId);
    if (!isAdmin)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ message: "Authorized" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

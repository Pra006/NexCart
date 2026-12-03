import { auth, currentUser } from "@clerk/nextjs/server";
import { syncClerkUser } from "@/lib/sync-clerk-user";

export const runtime = "nodejs";

export async function POST() {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "Authentication required." }, { status: 401 });
  }

  const clerkUser = await currentUser();

  if (!clerkUser || clerkUser.id !== userId) {
    return Response.json({ error: "Unable to verify the Clerk user." }, { status: 401 });
  }

  const primaryEmail =
    clerkUser.emailAddresses.find(
      (address) => address.id === clerkUser.primaryEmailAddressId,
    ) ?? clerkUser.emailAddresses[0];

  const name = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ");

  await syncClerkUser({
    id: clerkUser.id,
    email: primaryEmail?.emailAddress,
    name,
    image: clerkUser.imageUrl,
  });

  return Response.json({ synced: true });
}

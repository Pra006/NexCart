import { prisma } from "./db";

type ClerkUserProfile = {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
};

export async function syncClerkUser({
  id,
  email,
  name,
  image,
}: ClerkUserProfile) {
  const normalizedEmail = email?.trim();

  if (!id || !normalizedEmail) {
    throw new Error("Clerk user ID and email are required to sync a user.");
  }

  const normalizedName =
    name?.trim() || normalizedEmail.split("@")[0] || "NexCart customer";
  const normalizedImage = image?.trim() || "/user.png";

  return prisma.user.upsert({
    where: { id },
    create: {
      id,
      email: normalizedEmail,
      name: normalizedName,
      image: normalizedImage,
    },
    update: {
      email: normalizedEmail,
      name: normalizedName,
      image: normalizedImage,
    },
  });
}

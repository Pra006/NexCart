import { inngest } from "./client";
import { prisma } from "../lib/db";
import { syncClerkUser } from "../lib/sync-clerk-user";

function getUserProfile(data) {
  const primaryEmail =
    data.email_addresses?.find(
      (address) => address.id === data.primary_email_address_id,
    ) ?? data.email_addresses?.[0];

  return {
    id: data.id,
    email: primaryEmail?.email_address,
    name: [data.first_name, data.last_name].filter(Boolean).join(" "),
    image: data.image_url,
  };
}

export const syncUserCreated = inngest.createFunction(
  {
    id: "sync-user-created",
    triggers: [{ event: "clerk/user.created" }],
  },
  async ({ event }) => {
    await syncClerkUser(getUserProfile(event.data));
  },
);

export const syncUserUpdated = inngest.createFunction(
  {
    id: "sync-user-updated",
    triggers: [{ event: "clerk/user.updated" }],
  },
  async ({ event }) => {
    await syncClerkUser(getUserProfile(event.data));
  },
);
export const syncUserDeleted = inngest.createFunction(
  {
    id: "sync-user-deleted",
    triggers: [{ event: "clerk/user.deleted" }],
  },
  async ({ event }) => {
    const { data } = event;
    await prisma.user.deleteMany({
      where: { id: data.id },
    });
  },
);

import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { inngest } from "@/inngest/client";

export async function POST(request) {
  if (!process.env.CLERK_WEBHOOK_SIGNING_SECRET) {
    return Response.json(
      { error: "Clerk webhook signing secret is not configured." },
      { status: 500 },
    );
  }

  let event;
  try {
    event = await verifyWebhook(request);
  } catch {
    return Response.json({ error: "Invalid Clerk webhook signature." }, { status: 400 });
  }

  if (
    event.type === "user.created" ||
    event.type === "user.updated" ||
    event.type === "user.deleted"
  ) {
    await inngest.send({
      name: `clerk/${event.type}`,
      data: event.data,
    });
  }

  return Response.json({ received: true });
}

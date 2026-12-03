This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Clerk user synchronization

The app stores each authenticated Clerk user's ID, email, name, and image in the
Prisma `User` table. A signed-in session performs a server-verified sync once per
browser tab; Clerk webhooks also keep user creation and profile updates synced.

Configure these variables locally and for each applicable Vercel environment:

- `DATABASE_URL`: Neon pooled connection string used by the app.
- `DATABASE_URL_UNPOOLED`: Neon direct connection string used by Prisma CLI
  operations.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`: keys for the
  matching Clerk development or production instance.
- `CLERK_WEBHOOK_SIGNING_SECRET`: signing secret for that instance's Clerk
  webhook.

In the Clerk Dashboard, create a webhook pointing to
`https://<your-domain>/api/webhooks/clerk` and subscribe to `user.created`,
`user.updated`, and `user.deleted`. Use the corresponding development URL and
signing secret when testing locally. The deployed Inngest app must also serve
`/api/inngest` so it can process the verified Clerk events.

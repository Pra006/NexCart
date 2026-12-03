"use client";

import { useEffect, useRef } from "react";
import { useUser } from "@clerk/nextjs";

export default function UserSync() {
  const { isLoaded, isSignedIn, user } = useUser();
  const syncingUsers = useRef(new Set());

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;

    const key = `nexcart-user-synced:${user.id}`;

    if (sessionStorage.getItem(key) || syncingUsers.current.has(user.id)) return;

    syncingUsers.current.add(user.id);

    fetch("/api/users/sync", { method: "POST" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`User sync request failed with status ${response.status}.`);
        }

        sessionStorage.setItem(key, "true");
      })
      .catch((error) => {
        console.error("Could not sync the signed-in Clerk user.", error);
      })
      .finally(() => {
        syncingUsers.current.delete(user.id);
      });
  }, [isLoaded, isSignedIn, user]);

  return null;
}

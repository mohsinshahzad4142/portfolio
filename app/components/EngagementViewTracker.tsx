"use client";

import { useEffect } from "react";

export default function EngagementViewTracker({
  target,
}: {
  target: string;
}) {
  useEffect(() => {
    if (!target) return;

    fetch("/api/engagement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      keepalive: true,
      body: JSON.stringify({
        action: "view",
        target,
      }),
    }).catch((error) => {
      console.error("Engagement view tracking failed:", error);
    });
  }, [target]);

  return null;
}

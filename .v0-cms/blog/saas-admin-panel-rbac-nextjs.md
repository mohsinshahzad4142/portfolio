---
title: How to build a SaaS admin panel with role-based access in Next.js
description: "How to plan and build a SaaS admin panel in Next.js with role-based access control, protected routes and server-side permission checks."
date: '2026-12-27'
status: draft
tags:
  - Next.js
  - SaaS
  - RBAC
  - Admin Panels
---

An admin panel is where a SaaS team manages customers, plans and operations. The hardest part is rarely the tables and charts. It is making sure that each person can only see and change what their role allows.

This guide covers a practical approach to building a SaaS admin panel in Next.js with role-based access control (RBAC) that is enforced on the server, not just hidden in the interface.

## Model roles and permissions before you build screens

Start with data, not pages. A simple and flexible model looks like this:

- **users** — people who can sign in.
- **workspaces** (or organisations) — the tenant a user belongs to.
- **memberships** — connects a user to a workspace with a role.
- **roles** — for example `owner`, `admin`, `support` and `viewer`.
- **permissions** — named actions such as `users:read`, `users:update`, `billing:manage` and `reports:export`.

A membership row is the source of truth for "who can do what in which workspace". Storing permissions on the membership rather than in the session means an admin can revoke access immediately and the next request sees the change.

If your product is single-tenant, you can skip workspaces and attach roles directly to users. Keep the permission names the same so the rest of the code does not change.

## Enforce permissions in one place

Write one function that answers "can this user perform this action?" and reuse it everywhere.

```ts
// lib/auth/permissions.ts
export type Permission =
  | "users:read"
  | "users:update"
  | "billing:manage"
  | "reports:export";

const rolePermissions: Record<string, Permission[]> = {
  owner: ["users:read", "users:update", "billing:manage", "reports:export"],
  admin: ["users:read", "users:update", "reports:export"],
  support: ["users:read"],
  viewer: ["users:read"],
};

export function can(role: string, permission: Permission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}
```

In a real app, load the membership for the current user and workspace, then check `can(membership.role, permission)`.

## Check permissions on the server for every request

Client-side checks should only decide what UI to show. The server must verify every read and write.

With the App Router, server actions and route handlers are good places to do this:

```ts
// app/admin/users/actions.ts
"use server";

import { z } from "zod";
import { requirePermission } from "@/lib/auth/require-permission";
import { db } from "@/lib/db";

const updateUserSchema = z.object({
  userId: z.string().uuid(),
  status: z.enum(["active", "suspended"]),
});

export async function updateUserStatus(input: unknown) {
  await requirePermission("users:update");

  const data = updateUserSchema.parse(input);
  await db.user.update({
    where: { id: data.userId },
    data: { status: data.status },
  });
}
```

`requirePermission` should:

1. Read the authenticated session from an HttpOnly cookie.
2. Resolve the active workspace from the request, never from a client-supplied role.
3. Load the membership and check the permission.
4. Throw or redirect when the check fails.

A helper that looks like this keeps the rule in one place:

```ts
// lib/auth/require-permission.ts
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { can, type Permission } from "@/lib/auth/permissions";

export async function requirePermission(permission: Permission, workspaceId?: string) {
  const session = await getSession();
  if (!session) redirect("/login");

  const membership = await getMembership(session.userId, workspaceId);
  if (!membership || !can(membership.role, permission)) {
    throw new Error("Forbidden");
  }

  return { session, membership };
}
```

Middleware is useful for redirecting unauthenticated visitors away from `/admin`, but it should not be the only gate. Treat it as a coarse check on top of server-side authorisation.

## Filter data by workspace

Permission checks answer "can they use this feature?". Tenant isolation answers "which rows can they see?".

Every query in the admin panel should include the workspace id from the server-side membership:

```ts
const members = await db.membership.findMany({
  where: { workspaceId: membership.workspaceId },
  include: { user: true },
});
```

Never accept a `workspaceId` from the query string without confirming that the signed-in user belongs to it.

## Design the admin interface around permissions

Render navigation and actions based on the same permission names:

```tsx
const items = [
  { href: "/admin/users", label: "Users", permission: "users:read" as const },
  { href: "/admin/billing", label: "Billing", permission: "billing:manage" as const },
  { href: "/admin/reports", label: "Reports", permission: "reports:export" as const },
];

return (
  <nav aria-label="Admin">
    {items
      .filter((item) => can(membership.role, item.permission))
      .map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
  </nav>
);
```

For a `viewer` role, hide edit forms or render them disabled with an explanation. The server check still protects the action if someone sends the request directly.

## Useful admin panel pieces

- **User management** — search, filter by status and plan, open a detail view, change status with confirmation.
- **Audit log** — record who changed what and when. This is invaluable when a customer asks why a record changed.
- **Billing view** — show plan, subscription status and payment events from your payment provider. Treat the provider as the source of truth and verify webhooks.
- **Reporting tables** — server-side pagination and filters so the page stays fast as data grows.
- **Empty and error states** — make it clear when there are no results or a request failed.

## Test the permission matrix

Write down each role and each action, then test both the allowed and the denied path:

- A `support` user can view users but cannot update them.
- An `admin` user can update users in their own workspace, not another workspace.
- A `viewer` cannot call a server action directly by guessing its endpoint.

Automated tests that call the action as each role catch regressions when new features are added.

## Ship in small slices

Start with authentication, the membership model and a read-only user table. Add write actions with audit logging next, then billing and reports. Each slice should carry its own permission checks so the panel grows without becoming a list of exceptions.

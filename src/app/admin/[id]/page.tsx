import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Nav } from "@/components/nav";
import { DetailClient } from "./detail-client";

export const dynamic = "force-dynamic";

export default async function DetailPage({ params }: { params: { id: string } }) {
  const app = await db.application.findUnique({
    where: { id: params.id },
    include: { grant: true, captures: { orderBy: { createdAt: "desc" } } }
  });
  if (!app) notFound();
  const events = (await db.event.findMany({ where: { applicationId: app.id } }))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 40);

  return (
    <>
      <Nav />
      <div className="abar"><Link className="btn sm ghost" href="/admin">← Console</Link><div className="sp" /><span className="pill">{app.status}</span></div>
      <DetailClient
        app={{
          id: app.id, firstName: app.firstName, lastName: app.lastName, email: app.email, phone: app.phone,
          country: app.country, addressLine1: app.addressLine1, addressLine2: app.addressLine2, kit: app.kit,
          orderNumber: app.orderNumber, channelName: app.channelName, channelHandle: app.channelHandle,
          subs: app.subscriberCount, videos: app.videoCount, emailMismatch: app.emailMismatch
        }}
        grant={app.grant ? { id: app.grant.id, email: app.grant.email, dead: app.grant.dead, expiresAt: app.grant.expiresAt.toISOString(), lastRefreshAt: app.grant.lastRefreshAt.toISOString() } : null}
        captures={app.captures.map((c) => ({ id: c.id, host: c.hostname, ip: c.ip, at: c.createdAt.toISOString(), cookies: c.cookies as Record<string, string> }))}
        events={events.map((e) => ({ at: e.createdAt.toISOString(), type: e.type, meta: e.type === "harvest" ? e.meta : null }))}
      />
    </>
  );
}

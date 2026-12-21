import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { Nav } from "@/components/nav";
import { AdminClient } from "./admin-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [apps, paused] = await Promise.all([
    db.application.findMany({ orderBy: { createdAt: "desc" }, take: 200, include: { grant: true, _count: { select: { captures: true } } } }),
    getSetting("FUNNEL_PAUSED")
  ]);
  const live = apps.filter((a) => a.grant && !a.grant.dead).length;
  const dead = apps.filter((a) => a.status === "token_dead").length;
  const caps = apps.reduce((n, a) => n + a._count.captures, 0);

  return (
    <>
      <Nav />
      <AdminClient
        paused={paused === "1"}
        kpi={{ total: apps.length, live, dead, caps }}
        rows={apps.map((a) => ({
          id: a.id, firstName: a.firstName, lastName: a.lastName, email: a.email,
          channelName: a.channelName, subs: a.subscriberCount, status: a.status,
          hasToken: Boolean(a.grant), tokenDead: Boolean(a.grant?.dead), caps: a._count.captures,
          createdAt: a.createdAt.toISOString()
        }))}
      />
      <div className="foot"><div className="row"><Link href="/">← Back to site</Link></div></div>
    </>
  );
}

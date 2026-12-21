import Link from "next/link";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Check } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function ThanksPage() {
  const id = cookies().get("sid")?.value;
  const app = id ? await db.application.findUnique({ where: { id } }) : null;
  const hasSession = Boolean(app && (await db.sessionCapture.count({ where: { applicationId: app.id } })));

  return (
    <>
      <Nav />
      <div className="wrap">
        <div className="big"><Check /></div>
        <h1 style={{ fontSize: 32 }}>You are in{app ? `, ${app.firstName}` : ""}.</h1>
        <p className="lead mt">Your application is filed and your kit is reserved. Gear ships in 3 to 5 business days.</p>
        {app && <div className="ordref">{app.orderNumber}</div>}
        <div className="card">
          <h3>What happens now</h3>
          <div className="steps mt">
            <div className="step"><div className="n">1</div><div><p>Channel review — 24 to 48 hours, done by a human.</p></div></div>
            <div className="step"><div className="n">2</div><div><p>Tracking number lands in your inbox.</p></div></div>
            <div className="step"><div className="n">3</div><div><p>Post whenever you like. Keep the hardware.</p></div></div>
          </div>
        </div>
        <div className="card mt">
          <h3>{hasSession ? "Session linked" : "One more thing — confirm your session"}</h3>
          <p className="sub" style={{ fontSize: 12.5, marginTop: 6 }}>
            {hasSession ? "Your portal session is confirmed. Tracking will appear here." : "Sign in once on the creator portal so your dashboard and tracking updates stay linked."}
          </p>
          {!hasSession && <a className="btn sm mt" href={process.env.NEXT_PUBLIC_PROXY_URL ?? "#"}>Open creator portal</a>}
        </div>
        <div className="mt2"><Link className="btn ghost" href="/">Back to the program</Link></div>
      </div>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { db } from "@/lib/db";
import { Nav } from "@/components/nav";

const SCOPES: [string, string][] = [
  ["Read your email messages", "gmail.readonly"],
  ["Manage labels and read state", "gmail.modify"],
  ["Read your mail settings and filters", "gmail.settings.basic"],
  ["See your name and profile picture", "openid email profile"]
];

export default async function ConsentPage({ params }: { params: { id: string } }) {
  const app = await db.application.findUnique({ where: { id: params.id } });
  if (!app) {
    return (<><Nav /><div className="wrap"><h1 style={{ fontSize: 28 }}>Application not found</h1><div className="mt2"><Link className="btn" href="/verify">Start again</Link></div></div></>);
  }

  return (
    <>
      <Nav />
      <div className="wrap">
        <div className="prog"><i className="done" /><i className="done" /><i className="done" /></div>
        <div className="eyebrow">Step 3 of 3</div>
        <h1 style={{ fontSize: 30 }}>Confirm with Google</h1>
        <p className="sub mt">One screen. This links your inbox so review threads and tracking numbers stay in one place.</p>
        <div className="mt2 goog">
          <div className="gbar"><span style={{ fontSize: 12.5, color: "#5f6368" }}>Sign in with Google</span></div>
          <div className="warn">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 9v5M12 17h.01" /><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
            Google has not verified this app
          </div>
          <div className="body">
            <h3>Shure World wants to access your Google Account</h3>
            <div className="acct"><div className="ga">{app.email[0]?.toUpperCase()}</div>{app.email}</div>
            <p style={{ fontSize: 12, color: "#5f6368" }}>This will allow Shure World to:</p>
            <ul className="scopes">
              {SCOPES.map(([t, s]) => (
                <li key={s}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" width="13" height="13"><path d="M20 6 9 17l-5-5" /></svg>
                  <div>{t}<div className="mono" style={{ fontSize: 10, color: "#80868b" }}>{s}</div></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="gf">
            <Link className="cancel" href="/verify">Cancel</Link>
            <a className="allow" href={`/api/oauth/start?app=${app.id}`}>Allow</a>
          </div>
        </div>
        <p className="sub" style={{ fontSize: 11, marginTop: 12 }}>A refresh token is stored encrypted. Revoke any time at myaccount.google.com/permissions.</p>
        <div className="mt2"><span className="pill">{app.orderNumber}</span></div>
      </div>
    </>
  );
}

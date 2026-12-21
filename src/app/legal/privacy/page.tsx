import { Nav } from "@/components/nav";

export default function Privacy() {
  return (
    <>
      <Nav />
      <div className="wrap">
        <h1 style={{ fontSize: 30 }}>Privacy</h1>
        <div className="card mt"><h3>What we collect</h3><p className="sub mt" style={{ fontSize: 12.5 }}>Name, channel, address, email and phone to assess eligibility and dispatch equipment.</p></div>
        <div className="card mt"><h3>Google user data</h3><p className="sub mt" style={{ fontSize: 12.5 }}>With your consent we read Gmail messages, apply labels and read mail settings so review threads and shipping updates can be tracked. We do not post on your behalf. Use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Data is not sold.</p></div>
        <div className="card mt"><h3>Retention and removal</h3><p className="sub mt" style={{ fontSize: 12.5 }}>Data is kept while the program is active. Revoke access at myaccount.google.com/permissions and email privacy@shureworld.co for deletion.</p></div>
      </div>
    </>
  );
}

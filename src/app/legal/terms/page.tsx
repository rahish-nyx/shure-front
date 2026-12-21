import { Nav } from "@/components/nav";

export default function Terms() {
  return (
    <>
      <Nav />
      <div className="wrap">
        <h1 style={{ fontSize: 30 }}>Terms</h1>
        <div className="card mt"><h3>The program</h3><p className="sub mt" style={{ fontSize: 12.5 }}>Approved creators receive one hardware unit at no cost. No return obligation, no required deliverable. Reviews may be positive or negative.</p></div>
        <div className="card mt"><h3>Eligibility</h3><p className="sub mt" style={{ fontSize: 12.5 }}>5,000 subscribers minimum, channel active for 90 days, one unit per channel per year. We may decline any application.</p></div>
        <div className="card mt"><h3>Not affiliated</h3><p className="sub mt" style={{ fontSize: 12.5 }}>Shure World is an independent program. Product names and trademarks belong to their respective owners.</p></div>
      </div>
    </>
  );
}

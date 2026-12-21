import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingTop: 80, textAlign: "center" }}>
      <div className="eyebrow">404</div>
      <h1 style={{ fontSize: 30 }}>No such page</h1>
      <div className="mt2"><Link className="btn" href="/">Back to the program</Link></div>
    </div>
  );
}

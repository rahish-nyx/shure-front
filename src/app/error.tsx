"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap" style={{ paddingTop: 80, textAlign: "center" }}>
      <h1 style={{ fontSize: 30 }}>Something broke</h1>
      <p className="sub mt">The page failed to render. Nothing you entered is lost.</p>
      <div className="mt2"><button className="btn" onClick={reset}>Try again</button></div>
    </div>
  );
}

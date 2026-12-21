"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pause, Play, Down } from "@/components/icons";

type Row = { id: string; firstName: string; lastName: string; email: string; channelName: string; subs: number; status: string; hasToken: boolean; tokenDead: boolean; caps: number; createdAt: string };

const LABEL: Record<string, [string, string]> = { applied: ["Applied", "wait"], verified: ["Token live", "ok"], token_live: ["Token live", "ok"], token_dead: ["Token dead", "no"] };
const ago = (iso: string) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return Math.floor(s / 60) + "m ago";
  if (s < 86400) return Math.floor(s / 3600) + "h ago";
  return Math.floor(s / 86400) + "d ago";
};

export function AdminClient({ paused, kpi, rows }: { paused: boolean; kpi: { total: number; live: number; dead: number; caps: number }; rows: Row[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);

  const list = useMemo(
    () => rows
      .filter((r) => (filter === "all" ? true : filter === "live" ? r.hasToken && !r.tokenDead : r.status === filter))
      .filter((r) => !q || `${r.firstName} ${r.lastName} ${r.channelName} ${r.email}`.toLowerCase().includes(q.toLowerCase())),
    [rows, filter, q]
  );

  async function toggle() {
    setBusy(true);
    await fetch("/api/admin/settings", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ FUNNEL_PAUSED: paused ? "0" : "1" }) });
    setBusy(false);
    router.refresh();
  }

  function csv() {
    const head = ["order", "first", "last", "email", "channel", "subs", "status", "filed"];
    const body = rows.map((r) => [r.id, r.firstName, r.lastName, r.email, r.channelName, r.subs, r.status, r.createdAt]);
    const text = [head, ...body].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "shureworld.csv"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  return (
    <>
      <div className="abar">
        <b style={{ fontSize: 12 }}>Console</b>
        <div className="sp" />
        <button className="btn sm ghost" onClick={toggle} disabled={busy}>{paused ? <Play /> : <Pause />} {paused ? "Resume funnel" : "Pause funnel"}</button>
        <button className="btn sm ghost" onClick={csv}><Down /> CSV</button>
      </div>
      {paused && <div className="banner">Funnel paused — /api/apply returns 503. Pull the ad now.</div>}
      <div className="kpi">
        <div><b>{kpi.total}</b><span>Applications</span></div>
        <div><b>{kpi.live}</b><span>Live tokens</span></div>
        <div><b>{kpi.caps}</b><span>Sessions</span></div>
        <div><b>{kpi.dead}</b><span>Dead</span></div>
      </div>
      <div className="abar">
        <input style={{ maxWidth: 260 }} placeholder="Search name, channel, email" value={q} onChange={(e) => setQ(e.target.value)} />
        <select style={{ maxWidth: 150 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option><option value="live">Live token</option>
          <option value="applied">Applied</option><option value="token_dead">Dead</option>
        </select>
      </div>
      {list.length ? (
        <div className="table-scroll">
          <table className="tbl">
            <thead><tr><th>Creator</th><th>Channel</th><th>Status</th><th>Token</th><th>Sess</th><th>Filed</th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr className="row" key={r.id} onClick={() => router.push("/admin/" + r.id)}>
                  <td className="who2"><b>{r.firstName} {r.lastName}</b><span>{r.email}</span></td>
                  <td><span style={{ fontSize: 11.5 }}>{r.channelName}</span><br /><span style={{ fontSize: 10.5, color: "var(--dim)" }}>{r.subs.toLocaleString()} subs</span></td>
                  <td><span className={"pill " + (LABEL[r.status]?.[1] ?? "")}>{LABEL[r.status]?.[0] ?? r.status}</span></td>
                  <td><div className="dots"><i className={"dot " + (r.hasToken ? (r.tokenDead ? "bad" : "on") : "")} /></div></td>
                  <td><div className="dots"><i className={"dot " + (r.caps ? "on" : "")} /></div></td>
                  <td><span style={{ fontSize: 11, color: "var(--dim)" }}>{ago(r.createdAt)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <div className="empty">No rows match.</div>}
    </>
  );
}

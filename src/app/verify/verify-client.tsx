"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Arrow } from "@/components/icons";

type Channel = { channelId: string; channelName: string; channelHandle: string; subscriberCount: number; videoCount: number };

export function VerifyClient() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ch, setCh] = useState<Channel | null>(null);

  async function run() {
    setErr("");
    setCh(null);
    if (!/youtube\.com\/(@|channel\/)/i.test(url)) return setErr("Paste a full youtube.com/@handle or /channel/ link.");
    setBusy(true);
    try {
      const r = await fetch("/api/verify-channel", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ channelUrl: url })
      });
      const j = await r.json();
      if (!r.ok) setErr(j.error ?? "Lookup failed.");
      else if (j.channel.subscriberCount < 5000) setErr(`Only ${j.channel.subscriberCount.toLocaleString()} subscribers — 5,000 required.`);
      else {
        setCh(j.channel);
        sessionStorage.setItem("sw.channel", JSON.stringify(j.channel));
      }
    } catch {
      setErr("Network error, retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt2">
      <div className="field">
        <label htmlFor="churl">Channel URL</label>
        <input id="churl" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtube.com/@yourhandle" />
        {err && <div className="err">{err}</div>}
      </div>
      <button className="btn" onClick={run} disabled={busy}>
        {busy ? <span className="spinner" /> : <Check />} {busy ? "Reading channel…" : "Verify channel"}
      </button>
      {ch && (
        <>
          <div className="chan">
            <div className="ph">{ch.channelName[0]?.toUpperCase()}</div>
            <div style={{ flex: 1 }}><b>{ch.channelName}</b><span>{ch.subscriberCount.toLocaleString()} subscribers · {ch.videoCount.toLocaleString()} videos</span></div>
            <span className="pill ok">Eligible</span>
          </div>
          <div className="mt2"><button className="btn" onClick={() => router.push("/apply")}>Continue to details <Arrow /></button></div>
        </>
      )}
    </div>
  );
}

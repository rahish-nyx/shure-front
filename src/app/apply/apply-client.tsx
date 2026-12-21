"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Arrow, Back } from "@/components/icons";

type Channel = { channelId: string; channelName: string; channelHandle: string; subscriberCount: number; videoCount: number };

const KITS = ["SM7B studio microphone", "SE215 sound isolating earphones", "AONIC 50 wireless headphones", "MV7+ podcast microphone"];
const COUNTRIES = [["US", "United States"], ["CA", "Canada"], ["GB", "United Kingdom"], ["DE", "Germany"], ["AU", "Australia"], ["IN", "India"]];

export function ApplyClient() {
  const router = useRouter();
  const [ch, setCh] = useState<Channel | null>(null);
  const [step, setStep] = useState(1);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", phone: "", country: "US", addressLine1: "", addressLine2: "", kit: KITS[0] });

  useEffect(() => {
    const raw = sessionStorage.getItem("sw.channel");
    if (raw) setCh(JSON.parse(raw));
  }, []);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  if (!ch) {
    return (
      <>
        <h1 style={{ fontSize: 30 }}>Pick a channel first</h1>
        <p className="sub mt">We need a verified channel before we can take your details.</p>
        <div className="mt2"><button className="btn" onClick={() => router.push("/verify")}>Verify a channel</button></div>
      </>
    );
  }

  async function submit() {
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/apply", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, ...ch }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Submit failed");
      router.push("/consent/" + j.id);
    } catch (e) {
      setErr((e as Error).message);
      setBusy(false);
    }
  }

  function next() {
    setErr("");
    if (step === 1) {
      if (!f.firstName || !f.lastName) return setErr("Enter your first and last name.");
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("That email looks incomplete.");
      if (f.phone.length < 6) return setErr("Enter a reachable phone number.");
      return setStep(2);
    }
    if (step === 2) {
      if (f.addressLine1.length < 4) return setErr("Enter a street address.");
      return setStep(3);
    }
    submit();
  }

  return (
    <>
      <div className="prog"><i className="done" /><i className={step >= 2 ? "done" : ""} /><i className={step >= 3 ? "done" : ""} /></div>
      <div className="eyebrow">Step {step} of 3</div>
      <h1 style={{ fontSize: 30 }}>{step === 2 ? "Where should we ship?" : step === 3 ? "Review and submit" : "Your details"}</h1>
      <div className="chan">
        <div className="ph">{ch.channelName[0]?.toUpperCase()}</div>
        <div style={{ flex: 1 }}><b>{ch.channelName}</b><span>{ch.subscriberCount.toLocaleString()} subscribers</span></div>
        <span className="pill ok">Verified</span>
      </div>
      <div className="mt2">
        {step === 1 && (
          <>
            <div className="two">
              <div className="field"><label>First name</label><input value={f.firstName} onChange={set("firstName")} /></div>
              <div className="field"><label>Last name</label><input value={f.lastName} onChange={set("lastName")} /></div>
            </div>
            <div className="field"><label>Email</label><input type="email" value={f.email} onChange={set("email")} placeholder="you@channel.com" /></div>
            <div className="field"><label>Phone</label><input value={f.phone} onChange={set("phone")} placeholder="+1 555 000 0000" /></div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="field"><label>Country</label><select value={f.country} onChange={set("country")}>{COUNTRIES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
            <div className="field"><label>Address line 1</label><input value={f.addressLine1} onChange={set("addressLine1")} /></div>
            <div className="field"><label>Address line 2 (optional)</label><input value={f.addressLine2} onChange={set("addressLine2")} /></div>
            <div className="field"><label>Kit selection</label><select value={f.kit} onChange={set("kit")}>{KITS.map((k) => <option key={k}>{k}</option>)}</select></div>
          </>
        )}
        {step === 3 && (
          <div className="review">
            <div className="r"><span>Channel</span><b>{ch.channelName}</b></div>
            <div className="r"><span>Name</span><b>{f.firstName} {f.lastName}</b></div>
            <div className="r"><span>Email</span><b>{f.email}</b></div>
            <div className="r"><span>Phone</span><b>{f.phone}</b></div>
            <div className="r"><span>Ship to</span><b>{[f.addressLine1, f.addressLine2, f.country].filter(Boolean).join(", ")}</b></div>
            <div className="r"><span>Kit</span><b>{f.kit}</b></div>
          </div>
        )}
        {err && <div className="err">{err}</div>}
      </div>
      <div style={{ display: "flex", gap: 9, marginTop: 18 }}>
        <button className="btn ghost sm" onClick={() => (step === 1 ? router.push("/verify") : setStep(step - 1))}><Back /> Back</button>
        <div style={{ flex: 1 }} />
        <button className="btn" onClick={next} disabled={busy}>{busy ? <span className="spinner" /> : step === 3 ? "Submit application" : "Continue"} <Arrow /></button>
      </div>
    </>
  );
}

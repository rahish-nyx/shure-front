"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export function LoginClient() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  async function go() {
    setErr("");
    const r = await signIn("credentials", { email, password: pw, redirect: false });
    if (r?.error) setErr("Wrong email or password.");
    else window.location.href = "/admin";
  }

  return (
    <div className="mt2">
      <div className="field"><label>Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
      <div className="field"><label>Password</label><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} autoComplete="current-password" /></div>
      {err && <div className="err">{err}</div>}
      <button className="btn" style={{ width: "100%" }} onClick={go}>Sign in</button>
    </div>
  );
}

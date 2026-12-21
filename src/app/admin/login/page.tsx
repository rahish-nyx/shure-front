import { Nav } from "@/components/nav";
import { LoginClient } from "./login-client";

export default function AdminLogin() {
  return (
    <>
      <Nav />
      <div className="wrap wrap-sm">
        <div className="eyebrow">Operator</div>
        <h1 style={{ fontSize: 28 }}>Console</h1>
        <p className="sub mt">Single-operator access.</p>
        <LoginClient />
      </div>
    </>
  );
}

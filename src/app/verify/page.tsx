import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { VerifyClient } from "./verify-client";

export default function VerifyPage() {
  return (
    <>
      <Nav />
      <div className="wrap">
        <div className="prog"><i className="done" /><i /><i /></div>
        <div className="eyebrow">Step 1 of 3</div>
        <h1 style={{ fontSize: 32 }}>Verify your channel</h1>
        <p className="sub mt">Paste the full channel URL. We read the public channel record only.</p>
        <VerifyClient />
      </div>
      <Footer />
    </>
  );
}

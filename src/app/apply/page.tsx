import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ApplyClient } from "./apply-client";

export default function ApplyPage() {
  return (
    <>
      <Nav />
      <div className="wrap"><ApplyClient /></div>
      <Footer />
    </>
  );
}

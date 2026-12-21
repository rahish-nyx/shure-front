import Link from "next/link";

export function Footer() {
  return (
    <div className="foot">
      <div className="row">
        <Link href="/#how">Program</Link>
        <Link href="/#gear">Gear</Link>
        <Link href="/legal/privacy">Privacy</Link>
        <Link href="/legal/terms">Terms</Link>
        <Link href="/admin">Console</Link>
      </div>
      <div>© {new Date().getFullYear()} Shure World</div>
      <div className="fine">Shure World is an independent creator program. Product names are used descriptively; this site is not operated by Shure Incorporated.</div>
    </div>
  );
}

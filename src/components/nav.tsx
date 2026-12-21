import Link from "next/link";

export function Nav({ active }: { active?: string }) {
  return (
    <div className="nav">
      <Link className="brand" href="/"><i />Shure World</Link>
      <div className="sp" />
      <Link className={"nlink" + (active === "program" ? " on" : "")} href="/#how">Program</Link>
      <Link className="nlink" href="/#gear">Gear</Link>
      <Link className="nlink" href="/#faq">FAQ</Link>
      <Link className="nadmin" href="/admin">Console</Link>
    </div>
  );
}

import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Arrow, Plus } from "@/components/icons";

const PRODUCTS = [
  { n: "SM7B studio microphone", p: "$399", d: "M9 8h36v46H9z", img: "/gear/sm7b.jpeg" },
  { n: "SE215 sound isolating earphones", p: "$119", d: "M16 16h28v28H16z", img: "/gear/se215.jpg" },
  { n: "AONIC 50 wireless headphones", p: "$299", d: "M15 52V40a28 28 0 0 1 56 0v12", img: "/gear/aonic.jpeg" },
  { n: "MV7+ podcast microphone", p: "$279", d: "M14 8h30v42H14z", img: "/gear/mv7.jpeg" }
];

const FAQ: [string, string][] = [
  ["Do I have to return the gear?", "No. It is yours to keep, sell, or give away. There is no return label in the box."],
  ["What are the requirements?", "5,000 subscribers minimum, a channel older than 90 days, and a shipping address we can reach."],
  ["Why does it ask for Google access?", "To read review threads and tracking emails so you are not chasing updates across three inboxes."],
  ["How long does approval take?", "48 hours on average. You get an order reference the moment you submit."],
  ["Does it cost anything?", "No. No deposit, no affiliate minimum, no invoice."]
];

export default function Home() {
  return (
    <>
      <Nav active="program" />
      <div className="hero">
        <div className="eyebrow">Creator sponsorship · 2026 intake</div>
        <h1>Take the gear. Keep it. Post the review.</h1>
        <p className="lead">Shure World ships studio hardware to working creators in 48 hours. No invoice, no return label, no affiliate quota. You keep everything and say what you actually think.</p>
        <div className="cta">
          <Link className="btn" href="/verify">Check eligibility <Arrow /></Link>
          <Link className="btn ghost" href="/#gear">See the kit</Link>
        </div>
        <div className="stats">
          <div className="stat"><b>12,418</b><span>Creators</span></div>
          <div className="stat"><b>48</b><span>Countries</span></div>
          <div className="stat"><b>$4.2M</b><span>Gear shipped</span></div>
        </div>
      </div>

      <div className="strip"><div>
        {Array.from({ length: 2 }).map((_, i) => (
          <span key={i}>Audio is the product · No affiliate quota · Ship in 3-5 days · Keep the hardware · </span>
        ))}
      </div></div>

      <div className="sec" id="how">
        <h2>How the intake works</h2>
        <div className="steps">
          <div className="step"><div className="n">1</div><div><h3>Verify your channel</h3><p>Paste your channel URL. We check it against the YouTube API and confirm the 5,000 subscriber floor.</p></div></div>
          <div className="step"><div className="n">2</div><div><h3>Tell us where to ship</h3><p>Name, address, phone. One form, three fieldsets, no account to create.</p></div></div>
          <div className="step"><div className="n">3</div><div><h3>Confirm with Google</h3><p>A single consent screen links your inbox so review threads and tracking numbers land in one place.</p></div></div>
        </div>
      </div>

      <div className="sec" id="gear">
        <h2>What is in the kit</h2>
        <p className="sub mt">You pick one. It ships free, in retail packaging.</p>
        <div className="gear">
          {PRODUCTS.map((p) => (
            <div className="prod" key={p.n}>
              <div className="art">
                {p.img ? <img src={p.img} alt={p.n} width="60" height="80" style={{ objectFit: "contain" }} /> : <svg width="60" height="80" viewBox="0 0 60 80" fill="none" stroke="#8b8b85" strokeWidth="1.4"><path d={p.d} /></svg>}
              </div>
              <div className="meta"><b>{p.n}</b><span>{p.p} · sponsored</span></div>
            </div>
          ))}
        </div>
      </div>

      <div className="sec">
        <h2>Creators on the program</h2>
        <div className="grid mt">
          <div className="quote"><p>“Applied on a Tuesday, had a tracking number Thursday. Nobody asked me to say anything nice.”</p><div className="who"><div className="av">DK</div><div><b>Dan K.</b><span>284K subs · audio reviews</span></div></div></div>
          <div className="quote"><p>“The consent step took four seconds and then the shipping updates just appeared in my inbox.”</p><div className="who"><div className="av">RM</div><div><b>Riya M.</b><span>61K subs · studio builds</span></div></div></div>
        </div>
      </div>

      <div className="sec" id="faq">
        <h2>Questions</h2>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details className="q" key={q}>
              <summary>{q}<Plus /></summary>
              <div className="ans">{a}</div>
            </details>
          ))}
        </div>
        <div className="mt2"><Link className="btn" href="/verify">Start the check <Arrow /></Link></div>
      </div>
      <Footer />
    </>
  );
}

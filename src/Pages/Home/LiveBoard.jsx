// "Running right now": the best work as live tiles, each number read from the system itself.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import data from "../../data/index.json";
import { useLive, pct, nice, compact, FUND_SITE, MERGED_PRS } from "./live";

const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (reduce || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

function CountUp({ to, run, fmt = (x) => Math.round(x).toLocaleString("en-US"), ms = 1400 }) {
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!run) return;
    if (reduce) { setV(to); return; }
    let raf; const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      setV(to * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, run, ms]);
  return <span className="num">{fmt(v)}</span>;
}

function Race({ fund, run }) {
  const W = 640, H = 220, P = { l: 4, r: 4, t: 12, b: 22 };
  const all = [...fund.me, ...fund.spy, ...fund.brk];
  const lo = Math.min(...all) - 0.006, hi = Math.max(...all) + 0.006;
  const n = fund.me.length;
  const x = (i) => P.l + (i / (n - 1)) * (W - P.l - P.r);
  const y = (v) => P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b);
  const path = (vals) => vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const me = path(fund.me);
  return (
    <svg className={`race ${run ? "race--run" : ""}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
      aria-label={`Fund Lab ${pct(fund.me[n - 1] - 1)} vs S&P 500 ${pct(fund.spy[n - 1] - 1)} since ${nice(fund.start)}`}>
      <defs>
        <linearGradient id="race-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#356ac3" stopOpacity=".18" />
          <stop offset="1" stopColor="#356ac3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={P.l} x2={W - P.r} y1={y(1)} y2={y(1)} className="race--base" />
      <path d={`${me}L${x(n - 1)},${H - P.b}L${x(0)},${H - P.b}Z`} fill="url(#race-fill)" className="race--area" />
      <path d={path(fund.brk)} className="race--line race--brk" pathLength="1" />
      <path d={path(fund.spy)} className="race--line race--spy" pathLength="1" />
      <path d={me} className="race--line race--me" pathLength="1" />
      <circle cx={x(n - 1)} cy={y(fund.me[n - 1])} r="5" className="race--dot" />
    </svg>
  );
}

// one square per pipeline run, oldest first: green published, red failed, amber still running
function Runs({ statuses, run }) {
  const list = statuses.length ? statuses : [];
  return (
    <div className={`runs ${run ? "runs--run" : ""}`} aria-hidden="true">
      {list.map((st, i) => <i key={i} className={`r--${st}`} style={{ "--d": `${Math.min(i, 760) * 1.4}ms` }} />)}
    </div>
  );
}

// checks each demo from the visitor's own browser when the page opens; a dot only appears if it answered
function useDemoChecks(items) {
  const [up, setUp] = useState({});
  useEffect(() => {
    let alive = true;
    items.forEach((p) => {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 8000);
      fetch(p.live, { mode: "no-cors", cache: "no-store", signal: ctl.signal })
        .then(() => alive && setUp((u) => ({ ...u, [p.id]: true })))
        .catch(() => alive && setUp((u) => ({ ...u, [p.id]: false })))
        .finally(() => clearTimeout(timer));
    });
    return () => { alive = false; };
  }, [items]);
  return up;
}



const LinkOr = ({ to, href, ...rest }) => (to ? <Link to={to} {...rest} /> : <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />);

// The board's cards, shared with the job-focused pages (which pass their own line, link and position).
export function ShayaakCell({ i = 0, to = "/?p=shayaak", text, style }) {
  const img = data.projects.find((p) => p.id === "shayaak")?.image;
  return (
    <Link className="cell cell--shayaak" to={to} style={{ "--i": i, ...style }}>
      <div className="shot"><img src={img} alt="Shayaak app" loading="lazy" /></div>
      <div className="cell--body">
        <div className="cell--top">
          <span className="cell--name">Shayaak</span>
          <span className="pill pill--live"><span className="live-dot" />Live on the App Store</span>
        </div>
        <p className="cell--text">{text || "A wellness app with an AI companion that calls 16 tools. Designed, built, shipped through App Store review and run solo, web and iOS."}</p>
        <div className="tags"><span>React</span><span>Swift</span><span>Node</span><span>Stripe + Apple IAP</span><span>250+ tests</span></div>
      </div>
    </Link>
  );
}

export function FundCell({ run, i = 1, line, style }) {
  const { fund, live } = useLive();
  const n = fund.me.length;
  const me = fund.me[n - 1] - 1, spy = fund.spy[n - 1] - 1;
  return (
    <a className="cell cell--fund" href={FUND_SITE} target="_blank" rel="noopener noreferrer" style={{ "--i": i, ...style }}>
      <div className="cell--top">
        <span className="cell--name">Fund Lab</span>
        <span className={`pill ${live ? "pill--live" : ""}`}>{live && <span className="live-dot" />}{live ? `Live · ${nice(fund.through)} close` : `As of ${nice(fund.through)}`}</span>
      </div>
      {line && <p className="cell--text cell--line">{line}</p>}
      <p className="cell--eyebrow">Simulated $100M account, no real money. Picks made by my Rust research lab since {nice(fund.start)}.</p>
      <div className="fund--big"><CountUp run={run} to={me} fmt={(x) => pct(x)} /> <span>since {nice(fund.start)}</span></div>
      <div className="fund--chips">
        <span className="chip">S&amp;P 500 {pct(spy, 2)}</span>
        <span className="chip">Berkshire {pct(fund.brk[n - 1] - 1, 2)}</span>
      </div>
      <Race fund={fund} run={run} />
      <div className="legend"><i className="lg lg--me" />Fund Lab <i className="lg lg--spy" />S&amp;P 500 <i className="lg lg--brk" />Berkshire</div>
      <div className="cell--foot">
        <span><b>{pct(fund.cagr)}/yr</b> backtest 2016–24 vs S&amp;P {pct(fund.spyCagr)} · {fund.versions} strategies tested · {fund.stocks.toLocaleString("en-US")} stocks daily</span>
        <span className="cell--go">Open dashboard ↗</span>
      </div>
    </a>
  );
}

export function KeepsRunningCell({ i = 2, to = "/?p=keepsrunning", text, style }) {
  return (
    <Link className="cell cell--kr" to={to} style={{ "--i": i, ...style }}>
      <div className="cell--top">
        <span className="cell--name">Keeps Running</span>
        <span className="pill">Founder</span>
      </div>
      <p className="cell--text">{text || "Four AI agents built to run a small office's front desk. The model decides; code gates every action, and every outbound message waits for the owner's approval."}</p>
      <div className="agents">
        {["Answer + book", "Chase paperwork", "Read documents", "Update clients"].map((a, k) => (
          <span key={a} style={{ "--k": k }}><i />{a}</span>
        ))}
      </div>
    </Link>
  );
}

export function OssCell({ run, i = 4, to, line, style }) {
  const { oss } = useLive();
  return (
    <LinkOr className="cell cell--oss" to={to} href={MERGED_PRS} style={{ "--i": i, ...style }}>
      <div className="cell--top">
        <span className="cell--name">Open source</span>
        <span className="pill">MLflow + Transformers</span>
      </div>
      {line && <p className="cell--text cell--line">{line}</p>}
      <div className="oss--big"><CountUp run={run} to={oss.count} /> <span>PRs merged</span></div>
      <ul className="prs">
        {oss.prs.slice(0, 6).map((p) => (
          <li key={p.n}><span className="check">✓</span><span className="pr--n">#{p.n}</span><span className="pr--t"><b>{p.repo}</b> {p.title}</span></li>
        ))}
      </ul>
    </LinkOr>
  );
}

export default function LiveBoard() {
  const { yt } = useLive();
  const [ref, run] = useInView();
  const [hacks] = useState(() => data.projects.filter((p) => p.categories.includes("Hackathons")));
  const [withDemo] = useState(() => hacks.filter((p) => p.live));
  const up = useDemoChecks(withDemo);
  const upCount = Object.values(up).filter(Boolean).length;

  return (
    <section id="live" className={`board--section ${run ? "board--in" : ""}`} ref={ref}>
      <div className="board--header">
        <p className="section--eyebrow"><span className="live-dot" aria-hidden="true" /> Running right now</p>
        <h2 className="section--heading">Not screenshots. Live systems.</h2>
        <p className="section--sub">The Fund Lab, video and open source numbers load straight from the source each time you open this page.</p>
      </div>

      <div className="board">
        <ShayaakCell />
        <FundCell run={run} />
        <KeepsRunningCell />

        <Link className="cell cell--yt" to="/?p=youtube-agent" style={{ "--i": 3 }}>
          <div className="cell--top">
            <span className="cell--name">Video pipeline</span>
            <span className="pill pill--live"><span className="live-dot" />Publishing</span>
          </div>
          <div className="yt--big"><CountUp run={run} to={yt.views} fmt={(x) => compact(x)} /> <span>views on {yt.channels} YouTube channels</span></div>
          <p className="cell--eyebrow">{yt.published.toLocaleString("en-US")} videos published unattended since {yt.since} · {yt.success}% of runs succeed</p>
          <Runs statuses={yt.statuses} run={run} />
          <div className="runs--legend"><span><i className="r--done" />published</span><span><i className="r--failed" />failed</span><span>one square per run</span></div>
        </Link>

        <OssCell run={run} />

        <div className="cell cell--hack" style={{ "--i": 5 }}>
          <div className="cell--top">
            <span className="cell--name">Competition builds</span>
            {upCount > 0 && <span className="pill pill--live"><span className="live-dot" />{upCount} {upCount === 1 ? "demo" : "demos"} answering right now</span>}
          </div>
          <p className="cell--eyebrow">{hacks.length} competition builds for hackathons hosted by PayPal, NVIDIA, Amazon, OpenCV and others.{upCount > 0 && " Your browser just pinged each live demo; a green dot means it answered."}</p>
          <div className="demos">
            {hacks.map((h, i) => (
              <Link key={h.id} to={`/?p=${h.id}`} className="demo" style={{ "--k": i }}>
                <span className={`demo--dot ${up[h.id] ? "is-up" : h.live && !(h.id in up) ? "is-wait" : ""}`} />
                <span className="demo--name">{h.title.split(" — ")[0]}</span>
                <span className="demo--by">{h.kicker.replace(/ · (Oct|Nov|Dec|Jan|Feb) 20\d\d$/, "").replace(/^Built for the /, "")}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

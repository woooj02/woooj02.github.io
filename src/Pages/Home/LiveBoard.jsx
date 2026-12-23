// "Running right now": the best work as live tiles, each number read from the system itself.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import data from "../../data/index.json";
import { useLive, pct, nice, FUND_SITE, MLFLOW_PRS } from "./live";

const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useInView() {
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

function Uptime({ days, run }) {
  const cells = Array.from({ length: Math.min(days, 371) });
  return (
    <div className={`uptime ${run ? "uptime--run" : ""}`} aria-hidden="true">
      {cells.map((_, i) => <i key={i} style={{ "--d": `${(i % 53) * 9}ms` }} />)}
    </div>
  );
}

const HACK_MONTHS = ["Oct", "Nov", "Dec"];

export default function LiveBoard() {
  const { fund, mlflow, live } = useLive();
  const [ref, run] = useInView();
  const n = fund.me.length;
  const me = fund.me[n - 1] - 1, spy = fund.spy[n - 1] - 1;
  const byId = Object.fromEntries(data.projects.map((p) => [p.id, p]));
  const hacks = data.projects
    .filter((p) => p.categories.includes("Hackathons"))
    .map((p) => ({ ...p, month: (p.kicker.match(/(Oct|Nov|Dec|Jan|Feb) 20\d\d$/) || [])[1] }))
    .filter((p) => p.month);
  const demos = hacks.filter((p) => p.live).length;

  return (
    <section id="live" className={`board--section ${run ? "board--in" : ""}`} ref={ref}>
      <div className="board--header">
        <p className="section--eyebrow"><span className="live-dot" aria-hidden="true" /> Running right now</p>
        <h2 className="section--heading">Not screenshots. Live systems.</h2>
        <p className="section--sub">Every number on these tiles comes from the system itself and updates on its own.</p>
      </div>

      <div className="board">
        <a className="cell cell--fund" href={FUND_SITE} target="_blank" rel="noopener noreferrer" style={{ "--i": 0 }}>
          <div className="cell--top">
            <span className="cell--name">Fund Lab</span>
            <span className="pill pill--live"><span className="live-dot" />{live ? `Live · ${nice(fund.through)} close` : "Live"}</span>
          </div>
          <p className="cell--eyebrow">A $100M trial account, picked by my Rust research lab since {nice(fund.start)}</p>
          <div className="fund--big"><CountUp run={run} to={1e8 * (1 + me)} fmt={(x) => `$${Math.round(x).toLocaleString("en-US")}`} /></div>
          <div className="fund--chips">
            <span className={`chip ${me >= 0 ? "chip--good" : "chip--bad"}`}>{me >= 0 ? "▲" : "▼"} {pct(me, 2)}</span>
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

        <Link className="cell cell--shayaak" to="/?p=shayaak" style={{ "--i": 1 }}>
          <div className="shot"><img src={byId.shayaak?.image} alt="Shayaak app" loading="lazy" /></div>
          <div className="cell--body">
            <div className="cell--top">
              <span className="cell--name">Shayaak</span>
              <span className="pill pill--live"><span className="live-dot" />Live on the App Store</span>
            </div>
            <p className="cell--text">A wellness app with an AI companion that calls 16 tools. Designed, built, shipped through App Store review and run solo, web and iOS.</p>
            <div className="tags"><span>React</span><span>Swift</span><span>Node</span><span>Stripe + Apple IAP</span><span>250+ tests</span></div>
          </div>
        </Link>

        <a className="cell cell--mlflow" href={MLFLOW_PRS} target="_blank" rel="noopener noreferrer" style={{ "--i": 2 }}>
          <div className="cell--top">
            <span className="cell--name">MLflow</span>
            <span className="pill">Open source</span>
          </div>
          <div className="mlflow--big"><CountUp run={run} to={mlflow.count} /> <span>PRs merged</span></div>
          <ul className="prs">
            {mlflow.prs.slice(0, 4).map((p) => (
              <li key={p.n}><span className="check">✓</span><span className="pr--n">#{p.n}</span><span className="pr--t">{p.title}</span></li>
            ))}
          </ul>
        </a>

        <Link className="cell cell--kr" to="/?p=keepsrunning" style={{ "--i": 3 }}>
          <div className="cell--top">
            <span className="cell--name">Keeps Running</span>
            <span className="pill">Founder</span>
          </div>
          <p className="cell--text">Four AI agents run a small office's front desk. The model decides; code gates every action, and every outbound message waits for the owner's approval.</p>
          <div className="agents">
            {["Answer + book", "Chase paperwork", "Read documents", "Update clients"].map((a, i) => (
              <span key={a} style={{ "--k": i }}><i />{a}</span>
            ))}
          </div>
        </Link>

        <div className="cell cell--server" style={{ "--i": 4 }}>
          <div className="cell--top">
            <span className="cell--name">My server</span>
            <span className="pill pill--live"><span className="live-dot" />Up</span>
          </div>
          <div className="server--big"><CountUp run={run} to={fund.up} /> <span>days without a restart</span></div>
          <Uptime days={fund.up} run={run} />
          <p className="cell--text small">One Linux box hosts the live apps, demos and the Fund Lab, with research held to idle priority so the sites never slow down.</p>
        </div>

        <div className="cell cell--hack" style={{ "--i": 5 }}>
          <div className="cell--top">
            <span className="cell--name">Hackathon season</span>
            <span className="pill">{hacks.length} builds · {demos} live demos</span>
          </div>
          <div className="season">
            {HACK_MONTHS.map((m) => (
              <div className="season--col" key={m}>
                <span className="season--m">{m} 2026</span>
                <div className="season--items">
                  {hacks.filter((h) => h.month === m).map((h, i) => (
                    <Link key={h.id} to={`/?p=${h.id}`} className="season--chip" style={{ "--k": i }}>
                      {h.live && <span className="live-dot" />}
                      {h.title.split(" — ")[0]}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

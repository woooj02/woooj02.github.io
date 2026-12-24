// The job-focused pages show their projects as board cards, in the same style as the
// home page's "Running right now" board. Cards come in pairs; a card with a screenshot
// gets the wider side of its row.
import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import data from "../../data/index.json";
import ProjectModal from "../Home/ProjectModal";
import { shortTitle, inkFor } from "../Home/Gallery";
import { useInView, ShayaakCell, FundCell, KeepsRunningCell, MlflowCell } from "../Home/LiveBoard";

const ALIAS = { "market-terminal": "fund-lab" };
const WIDE = new Set(["shayaak"]);

// "Built for the QNX Global Hackathon · Dec 2026" -> "QNX Global Hackathon"
const by = (kicker = "") =>
  kicker === "Earlier work" ? "" : kicker.replace(/^Built for the /, "").replace(/ · [A-Z][a-z]{2} 20\d\d$/, "").replace(/ · demo on request$/, "");

function ProjectCell({ p, line, stat, i, style }) {
  return (
    <Link className={`cell cell--proj ${p.image || (!stat && p.color) ? "cell--img" : "cell--plain"}`} to={`?p=${p.id}`} style={{ "--i": i, "--accent": p.color, ...style }}>
      {p.image ? (
        <div className="shot"><img src={p.image} alt={`${shortTitle(p.title)} screenshot`} loading="lazy" /></div>
      ) : !stat && p.color ? (
        // no screenshot and no headline number: a coloured panel the height of a screenshot keeps the row even
        <div className="shot shot--type" style={{ background: p.color, color: inkFor(p.color) }} aria-hidden="true">
          <span>{p.short || shortTitle(p.title)}</span>
        </div>
      ) : null}
      <div className="cell--body">
        <div className="cell--top">
          <span className="cell--name">{p.short || shortTitle(p.title)}</span>
        </div>
        {by(p.kicker) && <p className="cell--eyebrow">{by(p.kicker)}</p>}
        {stat && <div className="proj--big"><span className="num">{stat[0]}</span> <span>{stat[1]}</span></div>}
        <p className="cell--text">{line}</p>
        <div className="tags">{p.tags.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</div>
        <span className="cell--go proj--go">Full write-up →</span>
      </div>
    </Link>
  );
}

export default function WorkBoard({ ids, lines = {}, stats = {}, extra = [] }) {
  const [ref, run] = useInView();
  const [params, setParams] = useSearchParams();
  const find = (id) => extra.find((p) => p.id === id) || data.projects.find((p) => p.id === id);
  const openId = ALIAS[params.get("p")] || params.get("p");
  const open = openId && find(openId);
  const close = () => { const next = new URLSearchParams(params); next.delete("p"); setParams(next, { preventScrollReset: true }); };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // widths in a 12-column grid: pairs, the side with a screenshot gets 7
  const visual = (id) => WIDE.has(id) || Boolean(find(id)?.image && !["fund-lab", "keepsrunning"].includes(id));
  const span = ids.map((id, k) => {
    if (k % 2 === 1 || k === ids.length - 1) return null;
    const a = visual(id), b = visual(ids[k + 1]);
    return a ? [7, 5] : b ? [5, 7] : [6, 6];
  });
  const width = (k) => (k === ids.length - 1 && k % 2 === 0 ? 12 : span[k - (k % 2)][k % 2]);

  return (
    <section id="projects" className={`board--section work ${run ? "board--in" : ""}`} ref={ref}>
      <div className="board">
        {ids.map((id, k) => {
          const style = { "--span": width(k) };
          const line = lines[id];
          if (id === "shayaak") return <ShayaakCell key={id} i={k} to="?p=shayaak" text={line} style={style} />;
          if (id === "fund-lab") return <FundCell key={id} run={run} i={k} line={line} style={style} />;
          if (id === "keepsrunning") return <KeepsRunningCell key={id} i={k} to="?p=keepsrunning" text={line} style={style} />;
          if (id === "mlflow") return <MlflowCell key={id} run={run} i={k} to="?p=mlflow" line={line} style={style} />;
          const p = find(id);
          return p ? <ProjectCell key={id} p={p} line={line} stat={stats[id]} i={k} style={style} /> : null;
        })}
      </div>
      {open && <ProjectModal item={open} onClose={close} />}
    </section>
  );
}

// Live numbers for the home page, fetched once and shared by the hero and the board.
// Every source is public; if one is down the page shows the last known values below instead.
import { useEffect, useState } from "react";

const FUND_URL = "https://stock-terminal.keepsrunning.com/dash.json";
const YT_URL = "https://keepsrunning.com/stats.json";
const MLFLOW_URL = "https://api.github.com/search/issues?q=repo:mlflow/mlflow+is:pr+is:merged+author:woooj02&sort=created&order=desc";
export const FUND_SITE = "https://stock-terminal.keepsrunning.com";
export const MLFLOW_PRS = "https://github.com/mlflow/mlflow/pulls?q=is%3Apr+author%3Awoooj02+is%3Amerged";

// last known values (Dec 22, 2026), shown until the live ones arrive
const FALLBACK = {
  fund: {
    through: "2026-12-22",
    start: "2026-11-27",
    dates: ["2026-11-27", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-21", "2026-12-22"],
    me: [1.0, 1.0198, 1.0479, 1.0383, 1.0789, 1.0604, 1.0252, 1.0511, 1.06, 1.0128, 1.0284, 1.0047, 0.9894, 1.0201, 1.0595, 1.0741, 1.0647, 1.0427],
    spy: [1.0, 1.0063, 1.0147, 1.0145, 1.0149, 0.9997, 0.9902, 0.9946, 0.9951, 0.9659, 0.9684, 0.9576, 0.9454, 0.9558, 0.9874, 1.002, 1.0076, 1.0038],
    brk: [1.0, 0.9885, 0.9878, 0.9917, 0.9891, 1.002, 0.9922, 0.9941, 0.984, 0.9703, 0.9654, 0.9666, 0.9543, 0.9611, 0.9756, 0.992, 0.9947, 1.0058],
    cagr: 0.2096,
    spyCagr: 0.1446,
    stocks: 6249,
    versions: 160,
    ideas: 19,
    up: 234,
  },
  mlflow: {
    count: 4,
    prs: [
      { n: 28607, at: "2026-12-11", title: "Record async Groq calls in mlflow.groq.autolog() traces" },
      { n: 28142, at: "2026-12-07", title: "Record streaming chat completions in mlflow.mistral.autolog() traces" },
      { n: 27287, at: "2026-11-25", title: "Record streaming chat completions in mlflow.groq.autolog() traces" },
      { n: 26959, at: "2026-11-16", title: "Record tool definitions passed as Mistral SDK models in mlflow.mistral traces" },
    ],
  },
  yt: { since: "13 May 2026", published: 733, runs: 752, views: 910890, channels: 4, success: 97.7, statuses: [] },
  live: false,
};

let cache = null;
let pending = null;
const listeners = new Set();

async function load() {
  const out = { ...FALLBACK, fund: { ...FALLBACK.fund }, mlflow: { ...FALLBACK.mlflow } };
  const [f, m, y] = await Promise.allSettled([
    fetch(FUND_URL, { cache: "no-store" }).then((r) => r.json()),
    fetch(MLFLOW_URL).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    fetch(YT_URL, { cache: "no-store" }).then((r) => r.json()),
  ]);
  if (y.status === "fulfilled" && y.value?.published) {
    const v = y.value;
    out.yt = { since: v.since, published: v.published, runs: v.runs, views: v.views, channels: v.channels, success: v.success, statuses: v.statuses || [] };
  }
  if (f.status === "fulfilled" && f.value?.tracks?.length) {
    const d = f.value, t = d.tracks[0], spyP = d.pros.find((p) => p.sym === "SPY");
    out.fund = {
      through: d.through,
      start: t.live.start,
      dates: t.live.dates,
      me: t.live.value,
      spy: t.live.pros.SPY,
      brk: t.live.pros["BRK.B"],
      cagr: t.cagr,
      spyCagr: spyP?.cagr ?? FALLBACK.fund.spyCagr,
      stocks: d.lab.stocks,
      versions: d.lab.versions,
      ideas: d.lab.experiments,
      up: d.lab.server_up_days ?? FALLBACK.fund.up,
    };
    out.live = true;
  }
  if (m.status === "fulfilled" && m.value?.items) {
    out.mlflow = {
      count: m.value.total_count,
      prs: m.value.items.map((i) => ({ n: i.number, at: (i.closed_at || "").slice(0, 10), title: i.title.replace(/`/g, "") })),
    };
  }
  return out;
}

export function useLive() {
  const [v, setV] = useState(cache || FALLBACK);
  useEffect(() => {
    listeners.add(setV);
    if (!cache && !pending) {
      pending = load().then((d) => {
        cache = d;
        listeners.forEach((fn) => fn(d));
      });
    }
    return () => listeners.delete(setV);
  }, []);
  return v;
}

export const compact = (x) => (x >= 1e6 ? `${(x / 1e6).toFixed(1)}M` : x >= 1e3 ? `${Math.round(x / 1e3)}K` : String(x));
export const pct = (x, d = 1) => `${x >= 0 ? "+" : "−"}${Math.abs(x * 100).toFixed(d)}%`;
export const nice = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

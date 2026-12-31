// Job-focused landing pages (/swe, /ai, /data, /analytics, /systems). The visitor's page is
// remembered for the session so the navbar's Resume button keeps matching it on other pages.
import FOCUS from "../../data/focus.json";
import data from "../../data/index.json";

export { FOCUS };
const KEY = "focus";

export const focusFromPath = (pathname) => {
  const k = pathname.replace(/^\/+|\/+$/g, "");
  return FOCUS[k] ? k : null;
};

export function rememberFocus(pathname) {
  try {
    const k = focusFromPath(pathname);
    if (k) sessionStorage.setItem(KEY, k);
    else if (pathname === "/") sessionStorage.removeItem(KEY);
  } catch (e) { /* storage blocked: links fall back to the general resume */ }
}

export function currentFocus(pathname) {
  const k = focusFromPath(pathname);
  if (k || pathname === "/") return k;
  try {
    const s = sessionStorage.getItem(KEY);
    return FOCUS[s] ? s : null;
  } catch (e) { return null; }
}

// One tile for every merged upstream PR; its modal lists each one with a link.
const prs = data.projects.filter((p) => /^(mlflow|transformers)-/.test(p.id)).reverse();
export const OSS_GROUP = {
  id: "oss",
  title: "Open source: six merged PRs to MLflow and Transformers",
  short: "Open source: 6 merged PRs",
  kicker: "mlflow/mlflow and huggingface/transformers · Nov–Dec 2026",
  color: "#0f62fe",
  summary: "Four pull requests merged into MLflow's tracing and two into Hugging Face Transformers, each after maintainer review.",
  description:
    "MLflow's autolog for Mistral and Groq dropped tool definitions from traces and recorded little or nothing for streaming and async calls. Transformers' server failed requests with integer logit_bias values and answered an unknown model with a 500. I wrote each fix with regression tests, and maintainers merged all six between November 16 and December 30, 2026.",
  tags: ["Python", "MLflow tracing", "Transformers", "Mistral SDK", "Groq SDK", "pytest"],
  categories: ["Open Source"],
  items: prs.map((p) => ({ ...p, summary: `${p.kicker.replace("mlflow/mlflow", "MLflow").replace("huggingface/transformers", "Transformers")}. ${p.summary}`, linkLabel: "PR ↗" })),
};

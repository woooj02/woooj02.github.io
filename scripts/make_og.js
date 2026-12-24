// Renders the 1200x630 share image for each job-focused page (public/og-<id>.png) in the
// style of public/og.png, using headless Chrome. Run: node scripts/make_og.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const FOCUS = require("../src/data/focus.json");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const page = (f) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap" rel="stylesheet">
<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #f6f6f3; font-family: Inter, sans-serif; }
  .wrap { position: absolute; inset: 0; padding: 0 85px; }
  .name { position: absolute; top: 78px; font-size: 30px; font-weight: 700; color: #121212; letter-spacing: -.01em; }
  h1 { position: absolute; top: 170px; margin: 0; font-weight: 800; letter-spacing: -.05em; line-height: .96; color: #121212; white-space: nowrap; }
  h1 span { display: block; color: #8b8b84; }
  .role { position: absolute; top: 474px; font-size: 28px; color: #55554f; }
  .line { position: absolute; top: 522px; font-size: 24px; color: #00805a; white-space: nowrap; }
</style></head><body><div class="wrap">
  <div class="name">Aryan Neopane</div>
  <h1 id="h">${esc(f.headline[0])}<span>${esc(f.headline[1])}</span></h1>
  <div class="role">${esc(f.eyebrow.split(" · ").slice(0, 2).join(" · "))}</div>
  <div class="line" id="l">${esc(f.ogLine)}</div>
</div><script>
  // largest headline size (up to 118px) that fits two lines in 1030px wide and 270px tall
  document.fonts.ready.then(() => {
    const h = document.getElementById("h"), l = document.getElementById("l");
    let s = 118; h.style.fontSize = s + "px";
    while ((h.scrollWidth > 1030 || h.offsetHeight > 270) && s > 60) h.style.fontSize = --s + "px";
    let t = 24; while (l.scrollWidth > 1030 && t > 16) l.style.fontSize = --t + "px";
  });
</script></body></html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
for (const [id, f] of Object.entries(FOCUS)) {
  const html = path.join(tmp, `${id}.html`);
  fs.writeFileSync(html, page(f));
  const out = path.join(__dirname, "..", "public", `og-${id}.png`);
  execFileSync("google-chrome", ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1200,630", "--virtual-time-budget=5000", `--screenshot=${out}`, `file://${html}`], { stdio: "ignore" });
  console.log(out);
}
fs.rmSync(tmp, { recursive: true, force: true });

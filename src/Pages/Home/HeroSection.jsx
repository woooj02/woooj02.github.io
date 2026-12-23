import { Link } from "react-router-dom";
import { useLive, pct, compact } from "./live";

export default function HeroSection() {
  const { fund, mlflow, yt } = useLive();
  const n = fund.me.length;
  return (
    <section id="heroSection" className="hero--section">
      <p className="hero--eyebrow">
        <span className="hero--dot" aria-hidden="true" />
        AI engineer · Denver, CO · Open to full-time roles and freelance work
      </p>
      <h1 className="hero--title">
        Software that
        <span className="hero--title-accent"> keeps running.</span>
      </h1>
      <p className="hero--description">
        I'm Aryan. I build AI systems that keep working after the demo: an app on the App Store, <b>{mlflow.count} pull requests</b> merged into MLflow, and a
        video pipeline with <b>{yt.published.toLocaleString("en-US")} uploads</b> and <b>{compact(yt.views)} views</b>.
      </p>
      <div className="hero--actions">
        <a href="#live" className="btn btn-primary">See what's running</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Resume ↗</a>
        <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
      </div>
      <a href="#live" className="hero--live" aria-label="Live status of my systems">
        <span className="hero--live-tag"><span className="live-dot" />Live now</span>
        <span className="hero--live-item">Shayaak on the App Store</span>
        <span className="hero--live-item"><b>{mlflow.count}</b> PRs merged into MLflow</span>
        <span className="hero--live-item"><b>{yt.views.toLocaleString("en-US")}</b> views on autopilot</span>
        <span className="hero--live-item">Fund Lab (simulated) <b className={fund.me[n - 1] >= fund.spy[n - 1] ? "up" : "down"}>{pct(fund.me[n - 1] - 1)}</b> vs S&amp;P {pct(fund.spy[n - 1] - 1)}</span>
      </a>
    </section>
  );
}

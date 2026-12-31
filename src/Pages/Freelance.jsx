import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import freelance from "../data/freelance";

const { email, call, tiers, items, hourly, guarantee, how, agencies, faq } = freelance;
const write = (about) => `mailto:${email}?subject=${encodeURIComponent(about)}`;

function Service({ s }) {
  return (
    <details className="fl--item" id={s.slug}>
      <summary>
        <span className="fl--name">{s.name}</span>
        <span className="fl--desc">{s.desc}</span>
        <span className="fl--price"><b>{s.price}</b><small>{s.time}</small></span>
      </summary>
      <div className="fl--body">
        {s.video && (
          <figure className="fl--video">
            <video controls muted playsInline preload="none" poster={s.video.poster} src={s.video.mp4} aria-label={s.video.label} />
            <figcaption>{s.video.caption}</figcaption>
          </figure>
        )}
        <div className="fl--cols">
          <div>
            <h4>What you get</h4>
            <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div>
            <h4>Where it stops</h4>
            <ul>{s.limits.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
        {s.proof && <p className="fl--note">{s.proof}</p>}
        {s.priceNote && <p className="fl--note">{s.priceNote}</p>}
        <a className="btn btn-primary" href={write(s.name)}>Email me about this</a>
      </div>
    </details>
  );
}

export default function Freelance() {
  const { hash } = useLocation();
  // Old keepsrunning.com/services/<slug> links land on /freelance/#<slug>: open that one and go to it.
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ block: "start", behavior: "auto" });
  }, [hash]);

  return (
    <>
      <section className="hire--hero">
        <p className="section--eyebrow">Open for freelance work</p>
        <h1 className="hire--hero-heading">
          Tell me the job.
          <br />
          <span className="hire--hero-accent">You get one fixed price.</span>
        </h1>
        <p className="hire--hero-sub">
          I turn work someone does by hand every week into software that does it for them. It runs on servers you own,
          tells a person when something fails, and the code is yours. Contracts and invoices come from my company,
          Keeps Running LLC.
        </p>
        <div className="hire--cta-row">
          <a className="btn btn-primary" href={write("Freelance work")}>Email me the job</a>
          <a className="btn btn-ghost" href={call} target="_blank" rel="noopener noreferrer">Book a 15-minute call ↗</a>
        </div>
        <p className="fl--note">I reply the same day, also when the answer is no.</p>
      </section>

      <section className="fl--section" id="services">
        <h2 className="section--heading">Services and prices</h2>
        <p className="section--sub">Each price is for the job as described. Open one to see what you get and where it stops.</p>
        {tiers.map((t) => (
          <div className="fl--tier" key={t.key}>
            <h3>{t.label}</h3>
            {items.filter((s) => s.tier === t.key).map((s) => <Service key={s.slug} s={s} />)}
          </div>
        ))}
        <div className="fl--pair">
          <div><h3>{hourly.title}</h3><p>{hourly.text}</p></div>
          <div><h3>{guarantee.title}</h3><p>{guarantee.text}</p></div>
        </div>
      </section>

      <section className="fl--section" id="how">
        <h2 className="section--heading">How it works</h2>
        <ol className="fl--steps">
          {how.map((h) => <li key={h.title}><h3>{h.title}</h3><p>{h.body}</p></li>)}
        </ol>
      </section>

      <section className="fl--section" id="agencies">
        <h2 className="section--heading">{agencies.title}</h2>
        <p className="section--sub">{agencies.body}</p>
        <dl className="fl--terms">
          {agencies.terms.map((t) => <div key={t.k}><dt>{t.k}</dt><dd>{t.v}</dd></div>)}
        </dl>
        <a className="btn btn-primary" href={write("Agency overflow")}>Send me a brief</a>
      </section>

      <section className="fl--section" id="questions">
        <h2 className="section--heading">Questions</h2>
        <div className="fl--faq">
          {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
        <p className="fl--note">
          The full terms are at <a href="https://keepsrunning.com/terms/">keepsrunning.com/terms</a>. Run a small office and want its admin
          work handled every month instead? That's <a href="https://keepsrunning.com/">Keeps Running</a>.
        </p>
      </section>
    </>
  );
}

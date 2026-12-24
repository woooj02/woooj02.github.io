// One job-focused landing page, driven by src/data/focus.json.
import { Link } from "react-router-dom";
import WorkBoard from "./WorkBoard";
import experience from "../../data/experience";
import { FOCUS, MLFLOW_GROUP } from "./focus";

export default function FocusPage({ id }) {
  const f = FOCUS[id];
  const rows = [...experience, ...(f.experience || [])];
  return (
    <main className={`focus focus--${id}`}>
      <section className="hero--section focus--hero">
        <p className="hero--eyebrow">
          <span className="hero--dot" aria-hidden="true" />
          {f.eyebrow}
        </p>
        <h1 className="hero--title">
          {f.headline[0]}
          <span className="hero--title-accent"> {f.headline[1]}</span>
        </h1>
        <p className="hero--description focus--intro">{f.intro}</p>
        <div className="hero--actions">
          <a href={f.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Resume ↗</a>
          <a href="#projects" className="btn btn-ghost">See projects</a>
          <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
        </div>
        <ul className="facts" aria-label="Key facts">
          {f.facts.map(([value, label]) => (
            <li key={label} className="facts--item">
              <span className="facts--value">{value}</span>
              <span className="facts--label">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <WorkBoard ids={f.projects} lines={f.lines} stats={f.stats} extra={[MLFLOW_GROUP]} />

      <section className="focus--about">
        <div className="focus--skills">
          <h2 className="exp--title">Skills</h2>
          <div className="skills--groups">
            {f.skills.map((group) => (
              <div key={group.label} className="skills--group">
                <h3 className="skills--group-label">{group.label}</h3>
                <div className="card--tags">
                  {group.items.map((item) => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="exp focus--exp">
          <h2 className="exp--title">Experience and education</h2>
          {rows.map((e) => (
            <div className="exp--row" key={e.role}>
              <span className="exp--date">{e.date}</span>
              <div>
                <p className="exp--role">{e.role}</p>
                <p className="exp--text">{e.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

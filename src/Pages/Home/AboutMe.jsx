import data from "../../data/index.json";
import Highlights from "./Highlights";

const experience = [
  { date: "Sep 2026 – Present", role: "Founder & Engineer, Keeps Running LLC", text: "Design, build and operate a multi-agent front-desk platform for small offices, with 45 scored LLM eval cases and 149 offline tests." },
  { date: "Sep 2023 – Dec 2023", role: "Teaching Assistant, Software Engineering, University of Colorado Denver", text: "Ran weekly office hours and code reviews in Python, C++, OOP and debugging." },
  { date: "Dec 2023", role: "B.S. Computer Science, University of Colorado Denver", text: "GPA 3.59, plus the Cybersecurity and Secure Computing Certificate (May 2023)." },
];

export default function AboutMe() {
  return (
    <section id="about" className="about--section">
      <div className="section--header">
        <p className="section--eyebrow">About</p>
        <h2 className="section--heading">Background</h2>
      </div>

      <Highlights />

      <div className="about--grid">
        <div className="about--text">
          <p>
            I'm a software engineer in the Denver metro area. I hold a B.S. in Computer
            Science from the University of Colorado Denver (Dec 2023, GPA 3.59) along
            with a Cybersecurity and Secure Computing Certificate, and I've run Linux
            as my daily driver since 2021.
          </p>
          <p>
            What sets my work apart is that I operate what I build. My projects don't
            end at a working demo — they get deployed to my own VPS infrastructure with
            nginx, systemd services, scheduled jobs, structured logging, alerting, and
            nightly backups, and then they keep running. A video pipeline has published 730+
            videos unattended across four YouTube channels since May 2026 (910K+ views), and a wellness app I built is
            live on the web and on the iOS App Store. I'm also building Keeps Running, a
            multi-agent front-desk platform for small offices, as founder of Keeps
            Running LLC. Between October and December 2026 I shipped ten solo hackathon
            builds, and four of my PRs have been merged into MLflow.
          </p>
          <p>
            At UC Denver I was a Teaching Assistant for Software Engineering — leading
            weekly office hours and code reviews covering Python, C++, OOP, and
            debugging, and writing supplemental walkthroughs that improved student
            comprehension scores by 20%. I also led the CS team on our University Rover
            Challenge entry, taking embedded C++ sensor subsystems from requirements
            through hardware integration and test.
          </p>
          <p>
            I'm a U.S. citizen, open to full-time software, data and AI roles in Denver or
            remote, and I also take freelance automation work.
          </p>
        </div>

        <div className="skills--groups">
          {data.skillGroups.map((group) => (
            <div key={group.label} className="skills--group">
              <h3 className="skills--group-label">{group.label}</h3>
              <div className="card--tags">
                {group.items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="exp">
        <h3 className="exp--title">Experience and education</h3>
        {experience.map((e) => (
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
  );
}

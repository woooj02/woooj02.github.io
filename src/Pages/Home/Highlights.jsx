import { Link } from "react-router-dom";

const highlights = [
  { value: "730+ videos, unattended", detail: "910K+ views on 4 channels since May 2026, 97% of runs succeed", to: "/projects?p=youtube-agent" },
  { value: "Live on the App Store", detail: "Shayaak, built and operated solo", href: "https://apps.apple.com/us/app/shayaak/id6790666246" },
  { value: "4 PRs merged into MLflow", detail: "Upstream tracing fixes and features", href: "https://github.com/mlflow/mlflow/pulls?q=is%3Apr+author%3Awoooj02+is%3Amerged" },
  { value: "10 hackathon builds", detail: "Oct–Dec 2026, for PayPal, NVIDIA, OpenCV and QNX events", to: "/projects?c=Hackathons" },
];

export default function Highlights() {
  return (
    <div className="highlights">
      {highlights.map((h) => {
        const inner = (
          <>
            <span className="highlights--value">{h.value}</span>
            <span className="highlights--detail">{h.detail}</span>
          </>
        );
        return h.to ? (
          <Link key={h.value} to={h.to} className="highlights--item">{inner}</Link>
        ) : (
          <a key={h.value} href={h.href} target="_blank" rel="noopener noreferrer" className="highlights--item">{inner}</a>
        );
      })}
    </div>
  );
}

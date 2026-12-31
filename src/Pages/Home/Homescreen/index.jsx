import { Link } from "react-router-dom";
import HeroSection from "../HeroSection";
import LiveBoard from "../LiveBoard";
import Gallery from "../Gallery";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LiveBoard />
      <Gallery picks eyebrow="Selected work" heading="Six to look at first" sub="Open any one for the full write-up, code and links." />
      <section className="fl--open-wrap">
        <div className="fl--open">
          <div>
            <h2>Open for freelance work</h2>
            <p>Automations, internal tools and websites at a fixed price, from $300. Or $65 an hour.</p>
          </div>
          <Link to="/freelance" className="btn btn-primary">See services and prices</Link>
        </div>
      </section>
    </>
  );
}

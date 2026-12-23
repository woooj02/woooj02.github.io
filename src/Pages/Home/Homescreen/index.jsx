import HeroSection from "../HeroSection";
import LiveBoard from "../LiveBoard";
import Gallery from "../Gallery";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LiveBoard />
      <Gallery eyebrow="All work" heading="Everything I've built" sub="Shipped products, hackathon builds, open-source work and earlier projects. Open any one for the full write-up and links." />
    </>
  );
}

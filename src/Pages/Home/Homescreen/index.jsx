import HeroSection from "../HeroSection";
import LiveBoard from "../LiveBoard";
import Gallery from "../Gallery";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LiveBoard />
      <Gallery picks eyebrow="Selected work" heading="Six to look at first" sub="Open any one for the full write-up, code and links." />
    </>
  );
}

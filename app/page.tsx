import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import InfoSections from "../components/InfoSections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <InfoSections />
    </main>
  );
}

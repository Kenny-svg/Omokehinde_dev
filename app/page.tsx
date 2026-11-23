import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Practice } from "@/components/practice";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <main id="content" style={{ overflowX: "clip" }}>
      <Hero />
      <Marquee />
      <Work />
      <Experience />
      <Practice />
      <About />
      <Contact />
    </main>
  );
}

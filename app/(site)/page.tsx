import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Lab } from "@/components/Lab";
import { Offscreen } from "@/components/Offscreen";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Skills />
      <Lab />
      <Offscreen />
      <Contact />
    </>
  );
}

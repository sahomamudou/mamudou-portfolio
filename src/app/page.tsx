import { Hero } from "@/components/hero";
import { About, Classes, Contact, Experience, Faq, Services, Testimonials, Work } from "@/components/sections";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Services />
      <Classes />
      <Work />
      <Experience />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}

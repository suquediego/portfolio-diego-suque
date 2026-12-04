import { ProfessionalWork } from "@/components/professional-work";
import { FeaturedWork } from "@/components/featured-work";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProfessionalWork />
      <FeaturedWork />
      <Footer />
    </main>
  );
}

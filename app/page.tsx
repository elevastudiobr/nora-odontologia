import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Clinic from "@/components/sections/Clinic";
import Treatments from "@/components/sections/Treatments";
import Technology from "@/components/sections/Technology";
import Results from "@/components/sections/Results";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <TrustBar />

      <Clinic />

      <Treatments />

      <Technology />

      <Results />

      <Experience />

      <Testimonials />

      <FinalCTA />

      <Footer />
    </main>
  );
}
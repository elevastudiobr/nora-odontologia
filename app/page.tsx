import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Clinic from "@/components/sections/Clinic";
import Treatments from "@/components/sections/Treatments";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <TrustBar />

      <Clinic />

      <Treatments />
    </main>
  );
}
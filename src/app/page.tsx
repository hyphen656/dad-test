import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Material } from "@/components/Material";
import { Story } from "@/components/Story";
import { Specs } from "@/components/Specs";
import { Reserve } from "@/components/Reserve";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" style={{ background: "var(--graphite)", minHeight: "100vh", overflowX: "hidden" }}>
      <Header />
      <Hero />
      <Material />
      <Story />
      <Specs />
      <Reserve />
      <Footer />
    </div>
  );
}

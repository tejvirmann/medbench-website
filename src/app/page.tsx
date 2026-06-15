import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import GroundTruth from "@/components/GroundTruth";
import SampleReport from "@/components/SampleReport";
import Security from "@/components/Security";
import Differentiators from "@/components/Differentiators";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Problem />
        <HowItWorks />
        <GroundTruth />
        <SampleReport />
        <Security />
        <Differentiators />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

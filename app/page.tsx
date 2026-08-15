import HeroSection from "@/components/home/HeroSection";
import FAQSection from "@/components/home/FAQSection";
import ValueProps from "@/components/home/ValueProps";
import TemplatesSection from "@/components/home/TemplatesSection";
import Footer from "@/components/layout/Footer";
import FounderSection from "@/components/home/FounderSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white overflow-hidden">
      <HeroSection />
      <ValueProps />
      <TemplatesSection />
      <FAQSection />
      <FounderSection />
      <Footer />
    </main>
  );
}

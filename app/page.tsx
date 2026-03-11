import SmoothScrollLayout from "@/components/SmoothScrollLayout";
import MinimalNavbar from "@/components/MinimalNavbar";
import HeroCinematic from "@/components/HeroCinematic";
import HeritageStory from "@/components/HeritageStory";
import ScrollRevealShowcase from "@/components/ScrollRevealShowcase";
import CraftsmanshipDetails from "@/components/CraftsmanshipDetails";
import LuxuryCheckout from "@/components/LuxuryCheckout";
import MinimalFooter from "@/components/MinimalFooter";

export default function Home() {
  return (
    <SmoothScrollLayout>
      <MinimalNavbar />
      <main>
        <HeroCinematic />
        <HeritageStory />
        <ScrollRevealShowcase />
        <CraftsmanshipDetails />
        <LuxuryCheckout />
      </main>
      <MinimalFooter />
    </SmoothScrollLayout>
  );
}

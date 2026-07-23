import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Secteurs from "@/components/Secteurs";
import Approche from "@/components/Approche";
import APropos from "@/components/APropos";
import PourQui from "@/components/PourQui";
import AppelAction from "@/components/AppelAction";
import Footer from "@/components/Footer";

/**
 * Landing page officielle de Sarabi Consulting (une seule page).
 */
export default function Accueil() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Secteurs />
        <Approche />
        <APropos />
        <PourQui />
        <AppelAction />
      </main>
      <Footer />
    </>
  );
}

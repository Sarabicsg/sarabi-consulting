import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Methode from "@/components/Methode";
import APropos from "@/components/APropos";
import Cible from "@/components/Cible";
import Footer from "@/components/Footer";

/**
 * Landing page Sarabi Consulting — quatre rubriques, une seule page.
 */
export default function Accueil() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Methode />
        <APropos />
        <Cible />
      </main>
      <Footer />
    </>
  );
}

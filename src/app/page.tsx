import { Areas } from "@/components/Areas";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ParallaxStack } from "@/components/ParallaxStack";
import { Process } from "@/components/Process";
import { Team } from "@/components/Team";
import { TeamGallery } from "@/components/TeamGallery";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <ParallaxStack hero={<Hero />}>
          <Team />
        </ParallaxStack>
        <Areas />
        <Process />
        <TeamGallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

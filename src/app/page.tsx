import Hero from "@/components/sections/Hero";
import Challenges from "@/components/sections/Challenges";
import Tracks from "@/components/sections/Tracks";
import Partners from "@/components/sections/Partners";
import Stakeholders from "@/components/sections/Stakeholders";
import Outcomes from "@/components/sections/Outcomes";
import Venue from "@/components/sections/Venue";
import Patron from "@/components/sections/Patron";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Challenges />
      <Tracks />
      <Stakeholders />
      <Outcomes />
      <Partners />
      <Venue />
      <Patron />
      <Contact />
    </>
  );
}

import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Sectors } from "@/components/site/Sectors";
import { TrackRecord } from "@/components/site/TrackRecord";
import { Credentials } from "@/components/site/Credentials";
import { Contact } from "@/components/site/Contact";

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Sectors />
      <TrackRecord />
      <Credentials />
      <Contact />
    </>
  );
}

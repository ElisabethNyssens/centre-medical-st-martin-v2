import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhoWeAre from "@/components/sections/WhoWeAre";
import { Info } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="bg-accent-light border-y border-accent-mid text-dark">
        <p className="text-sm text-center my-3 max-w-full">
          <Info className="inline text-accent bg-accent-mid p-1 rounded-full w-7 h-7 mr-2" />
          Le port du masque est
          <span className="font-bold"> vivement conseillé</span> dans le centre
          en cas d'infection respiratoire.
        </p>
      </div>
      <WhoWeAre />
      <Services />
    </>
  );
}

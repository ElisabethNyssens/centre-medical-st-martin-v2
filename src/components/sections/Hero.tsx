import image from "@/assets/photos/&ext-facade2.jpg";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";
import { Calendar, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <Section className="flex flex-row gap-8 lg:min-h-[calc(100vh-76.5px)]">
      <div className="md:w-1/2">
        <h1 className="flex flex-col text-6xl leading-none items-start">
          <span>Bienvenue</span>
          <span className="italic text-primary">au Centre Médical</span>
          <span>Saint-Martin.</span>
        </h1>
        <p className="my-3 max-w-lg">
          Un centre pluridisciplinaire au cœur historique de Marcinelle.
          Médecine générale, spécialisée, paramédicale et centre de prélèvement,
          sous un même toit.
        </p>

        <div className="mt-8 mb-8 flex gap-4">
          <Button variant="accent" link="/consultations">
            <Calendar className="h-4 w-4" />
            <span>Prendre rendez-vous</span>
          </Button>
          <Button variant="outline" link="/consultations">
            <MapPin className="h-4 w-4" />
            <span>Accéder au centre</span>
          </Button>
        </div>

        <div className="flex gap-8 justify-start">
          <div>
            <p className="text-primary text-xl font-bold my-0">8</p>
            <p className="text-xs my-0">Médecins généralistes</p>
          </div>
          <div>
            <p className="text-primary text-xl font-bold my-0">20+</p>
            <p className="text-xs my-0">Spécialistes & paramédicaux</p>
          </div>
          <div>
            <p className="text-primary text-xl font-bold my-0">6j/7</p>
            <p className="text-xs my-0">Centre de prélèvement</p>
          </div>
        </div>
      </div>

      <div className="md:w-1/2 flex-1">
        <img
          src={image}
          alt="Photo du centre médical Saint-Martin"
          className="w-full h-full object-cover rounded-xl shadow-xl"
        />
      </div>
    </Section>
  );
}

import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { DoorOpen, HeartHandshake, House, Users } from "lucide-react";

export default function WhoWeAre() {
  return (
    <Section className="flex flex-row items-start gap-10">
      <div className="flex-1">
        <Badge>Qui sommes-nous ?</Badge>
        <h2 className="">
          Une équipe pluridisciplinaire,{" "}
          <span className="text-primary italic block">
            au plus proche du patient.
          </span>
        </h2>
        <p>
          Situé en plein centre historique de Marcinelle, le Centre Médical
          Saint-Martin réunit des soignants qui aspirent à une prise en charge
          globale du patient en travaillant avec différents professionnels –
          toujours dans l’optique d’une médecine dite de famille.
        </p>
        <p>
          Le Centre se compose de
          <span className="font-bold"> 8 médecins généralistes</span>, d’un
          secrétariat, d’un centre de prélèvement sanguin et d’infirmières. Tout
          un étage – soit 8 salles de consultation – est destiné à la médecine
          spécialisée et au paramédical.
        </p>
      </div>
      <div className="grid gap-6 grid-cols-2 flex-1">
        <Card>
          <HeartHandshake className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Médecine de famille</h3>
          <p className="text-sm m-0">
            Un suivi personnalisé et continu, par des médecins qui vous
            connaissent.
          </p>
        </Card>
        <Card className="">
          <Users className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">
            Équipe pluridisciplinaire
          </h3>
          <p className="text-sm m-0">
            De nombreux spécialistes et paramédicaux réunis, pour une prise en
            charge globale et coordonnée.
          </p>
        </Card>
        <Card className="">
          <DoorOpen className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">8 salles dédiées</h3>
          <p className="text-sm m-0">
            Un étage entier consacré à la médecine spécialisée et au
            paramédical.
          </p>
        </Card>
        <Card className="">
          <House className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Ancré à Marcinelle</h3>
          <p className="text-sm m-0">
            Un centre de quartier, au cœur de Marcinelle, pour vous et votre
            famille.
          </p>
        </Card>
      </div>
    </Section>
  );
}

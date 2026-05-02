import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import {
  Brain,
  PersonStanding,
  Stethoscope,
  TestTubeDiagonal,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export default function () {
  return (
    <Section>
      <Badge>Nos services</Badge>
      <h2 className="max-w-xl">
        Une offre de soins complète,{" "}
        <span className="text-primary italic block">sous un même toit.</span>
      </h2>
      <div className="grid gap-6 grid-cols-3 flex-1 mt-6">
        <Card>
          <Stethoscope className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">
            Médecine générale & spécialisée
          </h3>
          <p className="text-md m-0">
            Médecine générale et consultations spécialisées en pneumologie,
            cardiologie et orthopédie.
          </p>
        </Card>
        <Card>
          <PersonStanding className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Kiné & podologie</h3>
          <p className="text-md m-0">
            Kinésithérapie, ostéopathie, posturologie, podologie et pédicure.
          </p>
        </Card>
        <Card>
          <Brain className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Psychologie & coaching</h3>
          <p className="text-md m-0">
            Psychologie, neuropsychologie, hypnothérapie et coaching de vie.
          </p>
        </Card>
        <Card>
          <UtensilsCrossed className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Diététique & cuisine</h3>
          <p className="text-md m-0">
            Consultations de diététique et cuisine équipée à disposition — pour
            des ateliers et cours.
          </p>
        </Card>
        <Card>
          <Users className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <h3 className="text-dark font-bold my-2">Salle polyvalente</h3>
          <p className="text-md m-0">
            Espace pour 30 personnes : réunions, coaching sportif, ateliers…
          </p>
        </Card>
        <Card className="relative">
          <TestTubeDiagonal className="text-primary bg-primary-light p-2 w-9 h-9 rounded-lg" />
          <Badge className="absolute top-4 right-4" variant="accent">
            Sans rendez-vous
          </Badge>
          <h3 className="text-dark font-bold my-2">Centre de prélèvement</h3>
          <p className="text-md m-0">Du lundi au samedi de 7h30 à 10h30.</p>
        </Card>
      </div>
    </Section>
  );
}

import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Mail, Phone } from "lucide-react";

export default function JoinTheTeam() {
  return (
    <Section>
      <Card size="large" variant="muted">
        <div className="flex flex-row justify-between items-center gap-8 p-4">
          <div className="max-w-2xl text-dark">
            <Badge>Rejoindre l'équipe</Badge>
            <h2 className="text-5xl font-bold text-dark max-w-2xl">
              Médecin <span className="text-primary italic ">spécialiste</span>{" "}
              ou <span className="text-primary italic">paramédical</span>
              &#8239;?
            </h2>
            <p>Nous cherchons encore quelques partenaires:</p>
            <ul className="list-disc list-outside pl-8">
              <li className="mb-2">
                <span className="font-bold text-dark">Spécialistes</span>{" "}
                (endocrinologue/diabétologue, gynécologue, dermatologue,
                chirurgien général/digestif, gastro-entérologue, urologue,
                psychiatre,…) pour des consultations d’une 1/2 journée ou plus
                par semaine ou par mois
              </li>
              <li>
                <span className="font-bold text-dark">Paramédicaux</span>{" "}
                (psychologue, ergothérapeute, diététicien.ne, podologue) qui
                souhaitent également tenir des consultations.
              </li>
            </ul>
            <p className="mb-0">
              Intéressé(e) ? Contactez-nous en précisant vos coordonnées, votre
              spécialité et votre souhait locatif.
            </p>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <Button
              variant="accent"
              className="w-full justify-start px-5 py-3"
              link="mailto:contact@centremedicalsaintmartin.be"
            >
              <Mail />
              <span>contact@centremedicalsaintmartin.be</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start px-5 py-3"
              link="tel:071364078"
            >
              <Phone />
              <span>0477 65 03 94</span>
            </Button>
          </div>
        </div>
      </Card>
    </Section>
  );
}

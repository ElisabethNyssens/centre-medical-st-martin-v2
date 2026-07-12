import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { busLines } from "@/data/busLines";
import { ArrowRight, Phone } from "lucide-react";

export default function Access() {
  return (
    <Section>
      <div className="flex flex-row items-end justify-between mb-8">
        <div>
          <Badge>Accéder au centre</Badge>
          <h2 className="max-w-xl mb-0">
            Nous trouver,{" "}
            <span className="text-primary italic block">nous joindre.</span>
          </h2>
        </div>
        <Card
          variant="accent"
          className="flex flex-row justify-between items-start divide-x divide-accent-mid"
        >
          <div className="pr-6">
            <h3 className="text-sm text-dark font-bold uppercase">
              Secrétariat
            </h3>
            <p className="text-sm mt-1">Ouverture : 7h - 19h</p>
            <Button variant="accent" link="tel:071364078">
              <Phone className="text-light h-5 w-5" />
              <span className="text-md font-bold">071/36.40.78</span>
            </Button>
          </div>
          <div className="pl-6">
            <h3 className="text-sm text-dark font-bold uppercase">Adresse</h3>
            <div className="flex flex-col mt-1 text-sm">
              <span>Av. Marius Meurée 10</span>
              <span>6001 Charleroi</span>
            </div>
            <a
              href="https://maps.google.com/?q=Avenue+Marius+Meurée+10,+6001+Charleroi"
              target="_blank"
              className="text-sm text-accent font-bold block pt-2 transition-colors hover:text-accent"
            >
              Itinéraire <ArrowRight className="inline-block w-4 h-4" />
            </a>
          </div>
        </Card>
      </div>
      <div className="flex flex-row justify-between gap-4">
        <Card size="large" className="flex-1">
          <Badge variant="neutral">En voiture</Badge>
          <h3 className="text-3xl my-2 font-bold text-dark font-heading">
            Parking en zone blanche
          </h3>
          <p>
            Sur la grand place derrière l’église et dans les rues avoisinantes :
            4h gratuites. Il suffit d’enregistrer son numéro de plaque et de
            prendre un ticket à la borne.
          </p>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5086.364285725723!2d4.447812!3d50.400443!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c22671b3a5a0c1%3A0xf9a07649ee7dc6b2!2sAvenue%20Marius%20Meur%C3%A9e%2010%2C%206001%20Charleroi!5e0!3m2!1sfr!2sbe!4v1596529817493!5m2!1sfr!2sbe"
            width="600"
            height="450"
            frameBorder="0"
            style={{ border: 0 }}
            className="max-h-80"
            allowFullScreen
            aria-hidden="false"
            tabIndex={0}
          />
        </Card>
        <Card size="large" className="flex-1">
          <Badge variant="neutral">En bus</Badge>
          <h3 className="text-3xl my-2 font-bold text-dark font-heading">
            Arrêt "Marcinelle Centre"
          </h3>
          <p>8 lignes de bus désservent l'arrêt situé devant le centre.</p>
          <ul className="divide-y divide-muted">
            {busLines.map((line) => (
              <li key={line.number} className="p-2">
                <a
                  href={line.url}
                  target="_blank"
                  className="flex gap-2 hover:text-primary transition-colors"
                >
                  <span className="bg-primary-light text-primary flex align-center justify-center w-8 rounded-md font-bold">
                    {line.number}
                  </span>
                  <span>{line.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

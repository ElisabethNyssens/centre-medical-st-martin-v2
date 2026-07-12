import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { bloodTestHours, cabinetHours } from "@/data/hours";

export default function Schedules() {
  return (
    <Section>
      <Badge>Horaires</Badge>
      <h2 className="max-w-xl">
        Quand nous
        <span className="text-primary italic"> rendre visite.</span>
      </h2>
      <div className="flex flex-row justify-between gap-4">
        <Card size="large" className="flex-1">
          <h3 className="text-3xl mb-3 font-bold text-dark font-heading">
            Cabinet de médecine
          </h3>
          <ul className="divide-y divide-muted">
            {cabinetHours.map((item) => (
              <li className="flex justify-between py-2 text-dark">
                <span>{item.day}</span>
                <span>{item.hours}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card size="large" className="flex-1 relative">
          <Badge className="absolute top-6 right-4" variant="accent">
            Sans rendez-vous
          </Badge>
          <h3 className="text-3xl mb-3 font-bold text-dark font-heading">
            Prélèvements sanguins
          </h3>
          <ul className="divide-y divide-muted">
            {bloodTestHours.map((item) => (
              <li className="flex justify-between py-2 text-dark">
                <span>{item.day}</span>
                <span>{item.hours}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { ExternalLink } from "lucide-react";

export default function PracticionerCard({
  practicioner,
}: {
  practicioner: {
    firstName: string;
    lastName: string;
    title?: string;
    specialty: string;
    agenda?: string;
  };
}) {
  return (
    <Card
      className="flex flex-row items-center justify-between gap-4"
      key={`${practicioner.firstName}${practicioner.lastName}`}
    >
      <div className="flex items-center gap-4">
        <div className="font-bold text-primary bg-primary-light h-12 w-12 rounded-full p-2 flex items-center justify-center">
          <span>{`${practicioner.firstName[0]}${practicioner.lastName[0]}`}</span>
        </div>
        <div>
          <span className="block font-bold text-dark">{`${practicioner.title ? practicioner.title + " " : ""}${practicioner.firstName} ${practicioner.lastName.toUpperCase()}`}</span>
          <span className="block">{practicioner.specialty}</span>
        </div>
      </div>
      {practicioner.agenda && (
        <Button link={practicioner.agenda} external>
          <span>Agenda</span>
          <ExternalLink className="h-4 w-4" />
        </Button>
      )}
    </Card>
  );
}

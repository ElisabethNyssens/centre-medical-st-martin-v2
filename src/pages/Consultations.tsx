import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PracticionerCard from "@/components/ui/PracticionerCard";
import {
  generalPractitioners,
  paramedicals,
  specialists,
} from "@/data/practicioners";
import { Phone, TestTubeDiagonal } from "lucide-react";
import { useState } from "react";

const tabs = [
  {
    id: "gen",
    label: "Généralistes",
    count: generalPractitioners.length,
  },
  {
    id: "spe",
    label: "Spécialistes",
    count: specialists.length,
  },
  {
    id: "par",
    label: "Paramédicaux",
    count: paramedicals.length,
  },
  { id: "pre", label: "Centre de prélèvement" },
];

const classNames = function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
};

export default function Consultations() {
  const [activeTab, setActiveTab] = useState("gen");

  return (
    <Section>
      <Badge>Consultations</Badge>
      <h1 className="text-5xl leading-14 my-4 font-bold max-w-lg">
        Trouvez votre praticien,{" "}
        <span className="text-primary italic">prenez rendez-vous.</span>
      </h1>
      <div className="flex flex-row items-start justify-between mb-8">
        <p className="max-w-xl mt-0">
          Le secrétariat, <span className="font-bold">ouvert de 7h à 19h</span>,
          vous permet de prendre rendez-vous par téléphone ou de transmettre une
          information à votre médecin.
        </p>
        <Button variant="accent" link="tel:071364078">
          <Phone className="text-light h-5 w-5" />
          <span className="text-lg font-bold">071/36.40.78</span>
        </Button>
      </div>

      {/* Tab navigation */}
      <div>
        {/* Mobile */}
        {/* <div className="grid grid-cols-1 sm:hidden">
            <select
              defaultValue={tabs.find((tab) => tab.current).id}
              aria-label="Select a tab"
              onChange={(e) => setActiveTab(e.target.id)}
              className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-2 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 dark:bg-white/5 dark:text-gray-100 dark:outline-white/10 dark:*:bg-gray-800 dark:focus:outline-indigo-500"
            >
              {tabs.map((tab) => (
                <option key={tab.id}>{tab.name}</option>
              ))}
            </select>
            <ChevronDownIcon
              aria-hidden="true"
              className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end fill-gray-500 dark:fill-gray-400"
            />
          </div> */}
        {/* Desktop */}
        <div className="hidden sm:block">
          <div className="border-b border-gray-200 dark:border-white/10">
            <nav aria-label="Tabs" className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={tab.id === activeTab ? "page" : undefined}
                  className={classNames(
                    tab.id === activeTab
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:border-gray-200 hover:text-gray-700",
                    "flex border-b-2 px-1 py-4 font-medium whitespace-nowrap cursor-pointer",
                  )}
                >
                  {tab.label}
                  {tab.count ? (
                    <span
                      className={classNames(
                        tab.id === activeTab
                          ? "bg-primary-light text-primary"
                          : "bg-gray-100 text-gray-900",
                        "ml-3 hidden rounded-full px-2.5 py-0.5 text-sm font-medium md:inline-block",
                      )}
                    >
                      {tab.count}
                    </span>
                  ) : null}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-8">
        {activeTab === "gen" && (
          <p>
            La prise de rendez-vous avec les généralistes peut également se
            faire en ligne via les agendas ci-dessous.
          </p>
        )}
        <div className="grid gap-6 grid-cols-2 flex-1 mt-6">
          {activeTab === "gen" &&
            generalPractitioners.map((generalPracticioner) => (
              <PracticionerCard practicioner={generalPracticioner} />
            ))}
          {activeTab === "spe" &&
            specialists.map((specialist) => (
              <PracticionerCard practicioner={specialist} />
            ))}
          {activeTab === "par" &&
            paramedicals.map((paramedical) => (
              <PracticionerCard practicioner={paramedical} />
            ))}
          {activeTab === "pre" && (
            <Card>
              <TestTubeDiagonal className="mx-4 mt-4 inline text-primary bg-primary-light p-2 w-11 h-11 rounded-lg" />
              <h2 className="text-4xl/10 font-bold px-4">
                Laboratoire Olivier
              </h2>
              <p className="px-4 text-dark">
                Du lundi au samedi matin, de 7h30 à 10h30, sans rendez-vous.
              </p>
              <p className="px-4">
                Centre de prélèvement sanguin ouvert 6 jours sur 7, 3 heures par
                jour.
              </p>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}

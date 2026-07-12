import mapImg from "@/assets/carte-ai.svg";
import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

export default function History() {
  const events = [
    {
      year: "2000",
      title: "Construction",
      description:
        "Le bâtiment accueille une agence bancaire pendant près de vingt ans.",
    },
    {
      year: "2019",
      title: "Transformation",
      description:
        "Des travaux sont réalisés pour accueillir le futur centre médical.",
    },
    {
      year: "2020",
      title: "Ouverture",
      description:
        "Les consultations débutent en mai 2020, d'abord par téléphone, puis sur place.",
    },
  ];

  return (
    <Section>
      <div className="flex flex-row justify-between">
        <div className="">
          <Badge>Le centre</Badge>
          <h2>
            Un peu d’histoire,
            <span className="text-primary italic block">
              au pied de l'église romane.
            </span>
          </h2>
          <p className="">
            Au cœur de Marcinelle, au pied d'une église romane millénaire dédiée
            à Saint-Martin, le Centre Médical occupe un bâtiment idéalement
            situé au carrefour de trois grands axes :
          </p>
          <ul className="list-disc list-inside pl-4">
            <li>l’avenue Marius Meurée, vers Charleroi,</li>
            <li>
              l’avenue Eugène Mascaux, vers Mont-sur-Marchienne et Beaumont,
            </li>
            <li>
              la rue de l’Ange, vers la chaussée de Philippeville, vers Couillet
              et Loverval.
            </li>
          </ul>
          <p className="max-w-2xl">
            Il est desservi par un{" "}
            <span className="font-semibold">
              arrêt de bus (Marcinelle Centre)
            </span>{" "}
            pour plusieurs lignes venant de ces diverses directions. Il est
            également tout proche du{" "}
            <span className="font-semibold">parking de la grand place</span> qui
            s’étend derrière l’église.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {events.map((event) => (
              <Card key={event.year}>
                <p className="text-sm font-semibold text-primary mt-0 mb-2">
                  {event.year}
                </p>
                <h3 className="mt-1 font-semibold text-dark">{event.title}</h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-gray">
                  {event.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
        <img
          src={mapImg}
          alt="Carte du centre médical"
          className="max-w-1/2 mx-auto pl-8"
        />
      </div>
    </Section>
  );
}

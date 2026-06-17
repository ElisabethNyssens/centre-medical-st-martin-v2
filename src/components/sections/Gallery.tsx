import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { photos } from "@/data/photos";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/styles.css";

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const tags = ["Tous", "Rez-de-chaussée", "1er étage", "2e étage"];
  const [filter, setFilter] = useState<string>("Tous");

  const filteredPhotos =
    filter === "Tous" ? photos : photos.filter((photo) => photo.tag === filter);

  return (
    <Section>
      <Badge>Galerie</Badge>
      <div className="flex flex-row items-end justify-between">
        <h2>
          Découvrez le centre{" "}
          <span className="text-primary italic block">en images.</span>
        </h2>
        <div className="flex flex-row gap-2 my-4">
          {tags.map((tag) => (
            <Button
              key={tag}
              variant={tag === filter ? "neutral" : "outline"}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>
      <div className={`columns-2 gap-4 md:columns-3 lg:columns-4`}>
        {filteredPhotos.map((photo, i) => (
          <div key={photo.src} className="mb-4 break-inside-avoid">
            <img
              src={photo.thumbnail}
              alt={photo.alt}
              className="rounded-md cursor-pointer hover:opacity-90 transition"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
            />
          </div>
        ))}
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        plugins={[Captions]}
        index={index}
        slides={filteredPhotos.map((photo) => ({
          src: photo.src,
          description: photo.alt,
        }))}
      />
    </Section>
  );
}

import Container from "@/components/layout/Container";
import Logo from "@/components/ui/Logo";
import { navItems } from "@/data/navItems";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-muted text-xs">
      <Container>
        <div className="flex flex-row justify-between my-6">
          {/* Logo and Description */}
          <div>
            <Logo variant="footer" />
            <p className="my-4 max-w-xs">
              Centre pluridisciplinaire au cœur de Marcinelle. Médecine
              générale, spécialisée, paramédicale et prélèvements.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <nav>
              <h4 className="mb-3 uppercase text-dark font-bold">Navigation</h4>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="transition hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="mb-3 uppercase text-dark font-bold">Horaires</h4>
            <ul className="space-y-2">
              <li>Lun – Ven : 7h – 19h</li>
              <li>Prélèv. : 7h30 - 10h30</li>
              <li>Sam : sur RDV</li>
              <li>Dim : fermé</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 uppercase text-dark font-bold">Contact</h4>
            <ul className="space-y-2">
              <li className="space-x-2">
                <Phone className="h-3 w-3 mb-0.5 text-dark inline" />
                <span>071/36.40.78</span>
              </li>
              <li className="space-x-2">
                <Mail className="h-3 w-3 text-dark inline" />
                <span>contact@centremedicalsaintmartin.be</span>
              </li>
              <li className="space-x-2">
                <MapPin className="h-3 w-3 mb-0.5 text-dark inline" />
                <span>Av. Marius Meurée 10, 6001 Charleroi</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-300 py-4 flex justify-between gap-6">
          <p className="m-0">
            © {new Date().getFullYear()} Centre médical Saint-Martin. Tous
            droits réservés.
          </p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-primary">
              Design & Development
            </Link>
            <Link to="/mentions-legales" className="hover:text-primary">
              Mentions légales
            </Link>
            <Link to="/confidentialite" className="hover:text-primary">
              Confidentialité
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

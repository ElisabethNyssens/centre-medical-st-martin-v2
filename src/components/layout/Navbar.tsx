import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { navItems } from "@/data/navItems";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="border-b border-muted sticky top-0 z-50 bg-light">
      <Container>
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4 py-2 lg:px-0 lg:py-3">
          <Logo />

          <div className="flex items-center gap-8">
            <nav>
              <ul className="flex items-center gap-8">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `text-sm font-medium transition ${
                          isActive
                            ? "text-primary"
                            : "text-text hover:text-primary"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <Button link="/consultations" variant="accent">
              Prendre rendez-vous
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}

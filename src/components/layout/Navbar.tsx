import Container from "@/components/layout/Container";
import Logo from "@/components/ui/Logo";
import { navItems } from "@/data/navItems";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="border-b border-muted">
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

            <a
              href="#contact"
              className="rounded-lg bg-accent px-5 py-3 font-medium text-white transition hover:opacity-90"
            >
              Prendre rendez-vous
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}

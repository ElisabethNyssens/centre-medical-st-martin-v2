import Button from "@/components/ui/Button";
import { navItems } from "@/data/navItems";
import { NavLink } from "react-router";

export default function DesktopNav() {
  return (
    <div className="hidden lg:flex items-center gap-8">
      <nav>
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? "text-primary" : "text-text hover:text-primary"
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
  );
}

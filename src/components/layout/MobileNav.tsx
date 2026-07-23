import Button from "@/components/ui/Button";
import { navItems } from "@/data/navItems";
import { NavLink } from "react-router";

export default function MobileNav({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={`lg:hidden overflow-hidden ${
        isOpen
          ? "max-h-96 translate-y-0 opacity-100"
          : "max-h-0 -translate-y-2 opacity-0"
      } transition-all duration-300 ease-in-out flex flex-col items-start gap-6`}
    >
      <nav className="w-full">
        <ul className="flex flex-col items-start gap-4">
          {navItems.map((item) => (
            <li key={item.path} className="w-full">
              <NavLink
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `text-sm font-medium transition block ${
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

      <Button link="/consultations" variant="accent" className="mb-4">
        Prendre rendez-vous
      </Button>
    </div>
  );
}

import Container from "@/components/layout/Container";
import DesktopNav from "@/components/layout/DesktopNav";
import MobileNav from "@/components/layout/MobileNav";
import Burger from "@/components/ui/Burger";
import Logo from "@/components/ui/Logo";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-muted sticky top-0 z-50 bg-light">
      <Container>
        <div className="mx-auto flex max-w-7xl items-center justify-between md:px-4 py-3 lg:px-0 lg:py-3">
          <Logo />
          <DesktopNav />
          <Burger
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />
        </div>
        <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </Container>
    </header>
  );
}

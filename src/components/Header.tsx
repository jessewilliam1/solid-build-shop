import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";
import { storeConfig } from "@/data/store";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Início", path: "/" },
  { label: "Produtos", path: "/produtos" },
  { label: "Lançamentos", path: "/lancamentos" },
  { label: "Ofertas", path: "/ofertas" },
  { label: "Guia de Medidas", path: "/guia-medidas" },
  { label: "Sobre", path: "/sobre" },
  { label: "FAQ", path: "/faq" },
  { label: "Contato", path: "/contato" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 lg:py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent font-heading text-lg font-bold text-accent-foreground">
            MC
          </div>
          <span className="text-lg font-bold tracking-tight lg:text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {storeConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary-foreground/10 ${
                location.pathname === link.path ? "bg-primary-foreground/15" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link to="/produtos">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <Search className="h-5 w-5" />
            </Button>
          </Link>
          <button
            className="lg:hidden rounded-md p-2 hover:bg-primary-foreground/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-primary-foreground/10 bg-primary px-4 pb-4 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-primary-foreground/10 ${
                location.pathname === link.path ? "bg-primary-foreground/15" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;

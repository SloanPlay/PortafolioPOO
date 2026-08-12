import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Inicio", href: "/#hero" },
  { label: "Sobre la materia", href: "/#about" },
  { label: "Trayectoria", href: "/#learning-path" },
  { label: "Prácticas", href: "/#practices" },
  { label: "POO", href: "/#oop" },
  { label: "Proyecto final", href: "/#final-project" },
  { label: "Repositorios", href: "/#repos" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/#")) {
      const id = href.substring(2);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/95 backdrop-blur-sm border-b border-green-dim/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          to="/"
          className="font-mono text-green-terminal font-semibold text-sm sm:text-base hover:text-green-terminal/80 transition-colors glitch-text"
        >
          C:\UNIVERSIDAD\POO&gt;
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="font-mono text-xs text-cream/60 hover:text-green-terminal transition-colors px-2 py-1"
            >
              {item.label}
            </a>
          ))}
          <span className="font-mono text-xs text-green-terminal ml-3 inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-terminal animate-pulse" />
            STATUS: ONLINE
          </span>
        </div>

        <button
          className="md:hidden text-cream/70 hover:text-green-terminal transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-bg/98 border-b border-green-dim/20">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="font-mono text-sm text-cream/70 hover:text-green-terminal py-2 px-2 transition-colors border-l-2 border-transparent hover:border-green-dim"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

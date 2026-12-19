import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./theme-toggle";
import { contactEmailUrl } from "../../data/site";

const navItems = [
  { name: "Our hub", to: "/#who-we-are" },
  { name: "Cohorts", to: "/#blockchain-courses" },
  { name: "Events", to: "/events" },
  { name: "Articles", to: "/articles" },
  { name: "Community", to: "/#join-network" },
];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname: path, hash } = useLocation();
  const pathname = path.replace(/\/+$/, "") || "/";
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    headerRef.current?.querySelector<HTMLElement>("#main-navigation a")?.focus({ preventScroll: true });
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onOutside = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1050px)");
    const onDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [isOpen]);
  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-container header-inner">
        <Link
          className="brand"
          to="/"
          aria-label="The BlockCapitol home"
          onClick={() => setIsOpen(false)}
        >
          <img src="/main-logo.png" alt="" width="42" height="46" />
          <span>
            <span className="brand-small">The</span>
            <span>
              Block<span className="brand-accent">Capitol</span>
            </span>
          </span>
        </Link>
        <nav
          className={isOpen ? "main-nav is-open" : "main-nav"}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {navItems.map(({ name, to }) => (
            <Link
              key={name}
              to={to}
              aria-current={
                `${pathname}${hash}` === to ||
                (pathname === to && pathname !== "/") ||
                (pathname.startsWith("/articles/") && to === "/articles")
                  ? "page"
                  : undefined
              }
              onClick={() => setIsOpen(false)}
            >
              {name}
            </Link>
          ))}
          <a
            className="button contact-button mobile-contact"
            href={contactEmailUrl}
            onClick={() => setIsOpen(false)}
          >
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="button contact-button header-cta" href={contactEmailUrl}>
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            ref={toggleRef}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="main-navigation"
          >
            {isOpen ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

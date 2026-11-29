import { Link } from "@tanstack/react-router";
import { CalendarDays, ChevronDown, ChevronUp, Home, Store } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import navLogo from "@/assets/tvc-nav-logo.png";

export const BOOKING_URL = "https://l.bttr.to/VdUno";

type SiteHeaderProps = {
  /** Show the previous/next section arrows (used on the long home page). */
  sectionArrows?: boolean;
};

function moveSection(direction: number) {
  const sections = Array.from(document.querySelectorAll("main > section"));
  const current = sections.reduce(
    (closest, section, index) =>
      Math.abs(section.getBoundingClientRect().top) <
      Math.abs(sections[closest]?.getBoundingClientRect().top ?? Infinity)
        ? index
        : closest,
    0,
  );
  sections[Math.max(0, Math.min(sections.length - 1, current + direction))]?.scrollIntoView({
    behavior: "smooth",
  });
}

export function SiteHeader({ sectionArrows = false }: SiteHeaderProps) {
  const [navOpen, setNavOpen] = useState(false);
  const close = () => setNavOpen(false);

  return (
    <header className="sticky-nav-header">
      <div className={`nav-wrapper ${navOpen ? "touch-active" : ""}`}>
        <Button
          variant="ghost"
          className="logo-circle"
          aria-label="Open navigation"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((open) => !open)}
        >
          <img src={navLogo} alt="The Virtual Clinic" />
        </Button>
        <nav className="expanded-card" aria-label="Main navigation">
          <Link
            to="/"
            className="nav-item"
            activeProps={{ "aria-current": "page" }}
            activeOptions={{ exact: true }}
            onClick={close}
          >
            <span className="nav-item-icon">
              <Home />
            </span>
            <span>Home</span>
          </Link>
          <Link
            to="/shop"
            className="nav-item"
            activeProps={{ "aria-current": "page" }}
            onClick={close}
          >
            <span className="nav-item-icon">
              <Store />
            </span>
            <span>Shop</span>
          </Link>
          {sectionArrows && (
            <div className="arrow-stack">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Previous section"
                onClick={() => moveSection(-1)}
              >
                <ChevronUp />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Next section"
                onClick={() => moveSection(1)}
              >
                <ChevronDown />
              </Button>
            </div>
          )}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="nav-item">
            <span className="nav-item-icon">
              <CalendarDays />
            </span>
            <span>Book care</span>
          </a>
        </nav>
      </div>
      <div className="header-shop">
        <Link
          to="/shop"
          className="header-shop-link"
          activeProps={{ "aria-current": "page" }}
          onClick={close}
        >
          <Store aria-hidden="true" />
          <span>Shop</span>
        </Link>
      </div>
    </header>
  );
}

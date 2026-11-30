import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { navigation } from "../../config/navigation";
import { getImage } from "../../data/images";
import "../../styles/interaction-polish.css";

const logo = getImage("IMG-BRAND-LOGO-001");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setScrolled(y > 24);

      if (!menuOpen && y > 180 && Math.abs(delta) > 7) {
        setHidden(delta > 0);
      } else if (y <= 180 || menuOpen) {
        setHidden(false);
      }

      lastY.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    lastY.current = window.scrollY;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header site-header-polished${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}`}
      >
        <Link to="/" className="brand" aria-label="Behind The Pulpit Ministry home">
          <img src={logo.src} alt={logo.alt} className="brand-logo" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.slice(1).map((item) => (
            <NavLink key={item.href} to={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/donate" className="donate-button">Donate</Link>
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu mobile-menu-polished ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-top">
          <img src={logo.src} alt="" className="mobile-logo" />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
            className="mobile-close"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="mobile-links" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <NavLink key={item.href} to={item.href} onClick={() => setMenuOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </NavLink>
          ))}
          <Link to="/donate" className="mobile-donate" onClick={() => setMenuOpen(false)}>
            Donate
          </Link>
        </nav>
      </div>
    </>
  );
}

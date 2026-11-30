import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { contact } from "../../config/contact";
import { navigation } from "../../config/navigation";
import { getImage } from "../../data/images";
import "../../styles/contact-footer.css";

export default function Footer() {
  const logo = getImage("IMG-BRAND-LOGO-001");

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo-wrap">
            <img src={logo.src} alt={logo.alt} className="footer-logo" />
          </div>
          <p>From Pressure to Identity, Healing &amp; Purpose.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <p>NAVIGATE</p>
          <div className="footer-nav-links">
            {navigation.map((item) => (
              <Link key={item.href} to={item.href}>{item.label}</Link>
            ))}
            <Link to="/donate">Donate</Link>
          </div>
        </nav>

        <div className="footer-contact">
          <p>CONNECT</p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          <span>{contact.location}</span>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        <span>BEHIND THE</span>
        <strong>PULPIT</strong>
      </div>

      <div className="footer-line" aria-hidden="true" />

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Behind The Pulpit Ministry</span>
        <span>BTP / UGANDA</span>
        <Link to="/contact">
          Contact <ArrowUpRight size={13} />
        </Link>
      </div>
    </footer>
  );
}

import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";
import ThemeToggle from "../theme/ThemeToggle";
import WhatsAppButton from "../contact/WhatsAppButton";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import "../../styles/contact-footer.css";
import BackToTop from "../navigation/BackToTop";
import "../../styles/floating-controls.css";
import "../../styles/css-selector-repair.css";
import "../../styles/internal-page-polish-v2.css";

export default function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div className="site-content">
        <Outlet />
      </div>
      <Footer />
<WhatsAppButton />
<BackToTop />
<ThemeToggle />
    </>
  );
}

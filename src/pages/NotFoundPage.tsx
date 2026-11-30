import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import PageMeta from "../components/layout/PageMeta";
import "../styles/production-content.css";

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found."
        noIndex
      />
      <p>404 / BTP</p>
      <div>
        <span>THIS PAGE IS</span>
        <h1>BEHIND<br />THE MAP.</h1>
        <p>The page you requested does not exist or may have moved.</p>
        <Link to="/"><ArrowLeft size={16} /> Return home</Link>
      </div>
    </main>
  );
}

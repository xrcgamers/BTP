import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router";
import type { MinistryEvent } from "../../data/events";

interface Props {
  event: MinistryEvent;
  featured?: boolean;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function EventCard({ event, featured = false }: Props) {
  return (
    <article className={`event-card ${featured ? "event-card-featured" : ""}`}>
      <div className="event-card-date">
        <CalendarDays size={16} />
        <span>{formatDate(event.startDate)}</span>
      </div>

      <div className="event-card-body">
        <p>{featured ? "FEATURED GATHERING" : "UPCOMING"}</p>
        <h3>{event.title}</h3>
        <p className="event-card-summary">{event.summary}</p>

        <div className="event-card-location">
          <MapPin size={15} />
          <span>{event.venue ? `${event.venue}, ${event.location}` : event.location}</span>
        </div>
      </div>

      <Link to={`/events/${event.slug}`} aria-label={`View ${event.title}`}>
        View event <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}

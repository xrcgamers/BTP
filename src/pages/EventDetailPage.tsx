import { ArrowLeft, CalendarDays, Clock3, MapPin } from "lucide-react";
import { Link, useParams } from "react-router";
import { getEventBySlug } from "../data/events";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function EventDetailPage() {
  const { slug = "" } = useParams();
  const event = getEventBySlug(slug);

  if (!event) {
    return (
      <section className="event-not-found">
        <p className="eyebrow">Event</p>
        <h1>EVENT NOT FOUND.</h1>
        <p>This event is unavailable or has not been published.</p>
        <Link to="/events"><ArrowLeft size={16} /> Back to events</Link>
      </section>
    );
  }

  return (
    <article className="event-detail">
      <Link to="/events" className="event-detail-back">
        <ArrowLeft size={15} /> All events
      </Link>

      <header>
        <p className="eyebrow">BTP Event</p>
        <h1>{event.title}</h1>
        <p className="event-detail-summary">{event.summary}</p>
      </header>

      <div className="event-detail-meta">
        <div>
          <CalendarDays size={18} />
          <span>DATE</span>
          <strong>{formatDate(event.startDate)}</strong>
        </div>

        {event.startTime && (
          <div>
            <Clock3 size={18} />
            <span>TIME</span>
            <strong>{event.startTime}</strong>
          </div>
        )}

        <div>
          <MapPin size={18} />
          <span>LOCATION</span>
          <strong>{event.venue ? `${event.venue}, ${event.location}` : event.location}</strong>
        </div>
      </div>

      <div className="event-detail-content">
        <p>{event.description}</p>
      </div>
    </article>
  );
}

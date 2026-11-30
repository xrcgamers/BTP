import EventCard from "../components/events/EventCard";
import EventsEmptyState from "../components/events/EventsEmptyState";
import { getPublishedEvents } from "../data/events";

export default function EventsPage() {
  const events = getPublishedEvents();

  return (
    <section className="events-page">
      <header className="events-page-hero">
        <p className="eyebrow">Events</p>
        <h1>GATHER.<br />GROW. CONNECT.</h1>
        <p>
          BTP gatherings create opportunities for fellowship, discipleship,
          learning, encounter and shared ministry experiences.
        </p>
      </header>

      {events.length ? (
        <div className="events-page-list">
          {events.map((event, index) => (
            <EventCard event={event} featured={index === 0} key={event.slug} />
          ))}
        </div>
      ) : (
        <EventsEmptyState />
      )}
    </section>
  );
}

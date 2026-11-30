import { CalendarDays } from "lucide-react";

interface Props {
  compact?: boolean;
}

export default function EventsEmptyState({ compact = false }: Props) {
  return (
    <div className={`events-empty ${compact ? "events-empty-compact" : ""}`}>
      <div className="events-empty-icon">
        <CalendarDays size={22} />
      </div>
      <div>
        <p className="events-empty-label">UPCOMING EVENTS</p>
        <h3>NEW GATHERINGS<br />WILL APPEAR HERE.</h3>
        <p className="events-empty-copy">
          There are no published BTP events at the moment. Approved event
          details can be added directly to the file-based events dataset.
        </p>
      </div>
    </div>
  );
}

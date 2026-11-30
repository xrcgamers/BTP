import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import { getPublishedEvents } from "../../data/events";
import EventCard from "../events/EventCard";
import EventsEmptyState from "../events/EventsEmptyState";
import "../../styles/home-events-motion.css";
// UpcomingEvents.tsx
import "../../styles/mobile-events-stories.css";

export default function UpcomingEvents() {
  const root = useRef<HTMLElement>(null);
  const events = getPublishedEvents();
  const featured = events.find((event) => event.featured) ?? events[0];
  const remaining = events.filter((event) => event.slug !== featured?.slug).slice(0, 2);

  useGSAP(() => {
    const rootElement = root.current;
    if (!rootElement) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const heading = gsap.timeline({
        scrollTrigger: {
          trigger: ".events-home-heading",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      heading
        .from(".events-home-heading > p", {
          autoAlpha: 0, x: -30, duration: .5,
        }, 0)
        .from(".events-home-heading > div > span", {
          autoAlpha: 0, y: 22, duration: .45,
        }, .08)
        .from(".events-home-heading h2", {
          autoAlpha: 0,
          yPercent: 28,
          skewY: 1.5,
          duration: .8,
          ease: "power3.out",
        }, .15)
        .from(".events-home-heading h2 em", {
          xPercent: 8,
          duration: .55,
          ease: "power2.out",
        }, .35);

      if (featured) {
        const cards = gsap.utils.toArray<HTMLElement>(".events-home-grid article");

        cards.forEach((card, index) => {
          gsap.from(card, {
            autoAlpha: 0,
            y: index === 0 ? 55 : 34,
            x: index === 0 ? -28 : 28,
            clipPath: index === 0
              ? "inset(0 0 18% 0)"
              : "inset(12% 0 0 0)",
            duration: .9,
            delay: index * .08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          });
        });

        gsap.fromTo(".events-home-grid",
          { "--btp-events-line": "0%" },
          {
            "--btp-events-line": "100%",
            ease: "none",
            scrollTrigger: {
              trigger: ".events-home-grid",
              start: "top 88%",
              end: "bottom 58%",
              scrub: .7,
            },
          } as gsap.TweenVars
        );
      } else {
        const empty = rootElement.querySelector<HTMLElement>(".events-empty");
        if (empty) {
          gsap.from(empty, {
            autoAlpha: 0,
            y: 45,
            scale: .985,
            duration: .8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: empty,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
        }
      }

      gsap.from(".events-home-footer > *", {
        autoAlpha: 0,
        y: 24,
        stagger: .1,
        duration: .6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".events-home-footer",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="upcoming-events" id="events" ref={root}>
      <header className="events-home-heading">
        <p>07 / UPCOMING EVENTS</p>
        <div>
          <span>GATHER &amp; GROW</span>
          <h2>
            COME TOGETHER.<br />
            <em>GROW TOGETHER.</em>
          </h2>
        </div>
      </header>

      {featured ? (
        <div className="events-home-grid">
          <EventCard event={featured} featured />
          <div className="events-home-side">
            {remaining.map((event) => (
              <EventCard event={event} key={event.slug} />
            ))}
          </div>
        </div>
      ) : (
        <EventsEmptyState compact />
      )}

      <div className="events-home-footer">
        <p>
          BTP gatherings, camps, fellowship opportunities and ministry
          activities will be announced here once confirmed.
        </p>
        <Link to="/events">
          View events <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

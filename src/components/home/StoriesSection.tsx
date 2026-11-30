import { Quote } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import { getApprovedTestimonies } from "../../data/testimonies";
import "../../styles/home-motion-closing.css";
// StoriesSection.tsx
import "../../styles/mobile-events-stories.css";

export default function StoriesSection() {
  const root = useRef<HTMLElement>(null);
  const stories = getApprovedTestimonies();

  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".stories-heading > p", {
        autoAlpha: 0, x: -28, duration: .55,
        scrollTrigger: { trigger: ".stories-heading", start: "top 82%", toggleActions: "play none none reverse" },
      });

      gsap.from(".stories-heading > div > *", {
        autoAlpha: 0, y: 42, stagger: .12, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: ".stories-heading", start: "top 78%", toggleActions: "play none none reverse" },
      });

      if (stories.length === 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".stories-empty",
            start: "top 80%",
            end: "top 48%",
            scrub: .7,
          },
        });

        tl.from(".stories-empty > svg", {
          autoAlpha: 0, scale: .55, rotate: -12, duration: .35,
        })
        .from(".stories-empty > div > p:first-child", {
          autoAlpha: 0, y: 20, duration: .3,
        }, .1)
        .from(".stories-empty h3", {
          autoAlpha: 0, yPercent: 32, letterSpacing: ".04em", duration: .65, ease: "power3.out",
        }, .18)
        .from(".stories-empty-copy", {
          autoAlpha: 0, y: 25, duration: .45,
        }, .42);
      } else {
        gsap.utils.toArray<HTMLElement>(".story").forEach((story, index) => {
          const portrait = story.querySelector(".story-portrait");
          const content = story.querySelector(".story-content");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });

          if (portrait) {
            tl.from(portrait, {
              clipPath: index % 2 === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
              scale: 1.05,
              duration: .95,
              ease: "power3.inOut",
            }, 0);
          }

          if (content) {
            tl.from(content, {
              autoAlpha: 0,
              y: 38,
              duration: .7,
              ease: "power3.out",
            }, .28);
          }
        });
      }
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="stories-home" id="stories" ref={root}>
      <header className="stories-heading">
        <p>08 / STORIES</p>
        <div>
          <span>VOICES FROM THE JOURNEY</span>
          <h2>
            STORIES OF<br />
            <em>GROWTH &amp; RESTORATION.</em>
          </h2>
        </div>
      </header>

      {stories.length > 0 ? (
        <div className="stories-list">
          {stories.map((story, index) => (
            <article className="story" key={story.id}>
              <div className={`story-portrait story-portrait-${(index % 3) + 1}`}>
                <span>{story.imageId ?? "APPROVED PORTRAIT"}</span>
                <small>BTP STORY</small>
              </div>

              <div className="story-content">
                <Quote size={30} strokeWidth={1.5} />
                <blockquote>{story.quote}</blockquote>
                <div className="story-person">
                  <strong>{story.name}</strong>
                  {story.role && <span>{story.role}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="stories-empty">
          <Quote size={31} strokeWidth={1.4} />
          <div>
            <p>STORIES WILL BE SHARED WITH CARE</p>
            <h3>REAL VOICES.<br />APPROVED STORIES.</h3>
            <p className="stories-empty-copy">
              BTP stories will appear here only after the testimony and its
              public presentation have been approved. No placeholder quote is
              presented as a real person&apos;s experience.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import { involvementPaths } from "../../data/involvement";
import "../../styles/home-motion-closing.css";
// GetInvolvedSection.tsx
import "../../styles/mobile-involved-donate.css";

export default function GetInvolvedSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".involved-heading > p", {
        autoAlpha: 0, x: -30, duration: .5,
        scrollTrigger: { trigger: ".involved-heading", start: "top 82%", toggleActions: "play none none reverse" },
      });

      gsap.from(".involved-heading > div > *", {
        autoAlpha: 0, y: 45, stagger: .12, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: ".involved-heading", start: "top 77%", toggleActions: "play none none reverse" },
      });

      gsap.utils.toArray<HTMLElement>(".involvement-row").forEach((row, index) => {
        const number = row.querySelector(".involvement-number");
        const title = row.querySelector("h3");
        const copy = row.querySelector("p");
        const link = row.querySelector("a");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            end: "top 52%",
            scrub: .65,
          },
        });

        if (number) tl.from(number, { autoAlpha: 0, scale: .5, rotate: -10, duration: .25 }, 0);
        if (title) tl.from(title, { autoAlpha: 0, x: index % 2 ? 42 : -42, duration: .5 }, .05);
        if (copy) tl.from(copy, { autoAlpha: 0, y: 24, duration: .4 }, .2);
        if (link) tl.from(link, { autoAlpha: 0, x: -18, duration: .35 }, .28);

        gsap.fromTo(row,
          { "--btp-involved-line": "0%" },
          {
            "--btp-involved-line": "100%",
            ease: "none",
            scrollTrigger: { trigger: row, start: "top 92%", end: "top 42%", scrub: .6 },
          } as gsap.TweenVars
        );
      });

      gsap.from(".involved-statement > *", {
        autoAlpha: 0,
        y: 30,
        stagger: .13,
        duration: .7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".involved-statement",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="get-involved-home" id="get-involved" ref={root}>
      <header className="involved-heading">
        <p>09 / GET INVOLVED</p>
        <div>
          <span>THERE IS A PLACE TO PARTICIPATE</span>
          <h2>
            STEP IN.<br />
            <em>WALK WITH US.</em>
          </h2>
        </div>
      </header>

      <div className="involvement-paths">
        {involvementPaths.map((path) => (
          <article className="involvement-row" key={path.id}>
            <span className="involvement-number">{path.number}</span>
            <h3>{path.title}</h3>
            <p>{path.description}</p>
            <Link to={path.href}>
              {path.actionLabel}
              <ArrowUpRight size={16} />
            </Link>
          </article>
        ))}
      </div>

      <div className="involved-statement">
        <span>BEHIND THE PULPIT MINISTRY</span>
        <p>From connection to service, every path begins with a conversation.</p>
        <Link to="/get-involved">
          Explore ways to get involved <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

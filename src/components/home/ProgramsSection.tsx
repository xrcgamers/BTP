import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import { programs } from "../../data/programs";
import RegistryImage from "../ui/RegistryImage";
import "../../styles/program-foundation-images.css";
import "../../styles/home-motion-who-programs.css";
import "../../styles/mobile-programs-gallery.css";

export default function ProgramsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".programs-home-heading > p", {
        autoAlpha: 0,
        x: -30,
        duration: .55,
        scrollTrigger: {
          trigger: ".programs-home-heading",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".programs-home-heading > div > *", {
        autoAlpha: 0,
        y: 48,
        stagger: .12,
        duration: .8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".programs-home-heading",
          start: "top 76%",
          toggleActions: "play none none reverse",
        },
      });

      const rows = gsap.utils.toArray<HTMLElement>(".program-editorial-row");

      rows.forEach((row, index) => {
        const imageFrame = row.querySelector<HTMLElement>(".program-editorial-image");
        const image = row.querySelector<HTMLElement>(".program-registry-visual");
        const copy = row.querySelectorAll<HTMLElement>(".program-reveal");
        const fromLeft = index % 2 === 0;

        if (imageFrame) {
          gsap.fromTo(
            imageFrame,
            {
              clipPath: fromLeft
                ? "inset(0 100% 0 0)"
                : "inset(0 0 0 100%)",
            },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.05,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: row,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -6, scale: 1.09 },
            {
              yPercent: 6,
              scale: 1.015,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: .8,
              },
            },
          );
        }

        gsap.from(copy, {
          autoAlpha: 0,
          x: fromLeft ? -34 : 34,
          y: 18,
          duration: .8,
          stagger: .1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.fromTo(
          row,
          { "--btp-program-line": "0%" },
          {
            "--btp-program-line": "100%",
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              end: "top 38%",
              scrub: .7,
            },
          } as gsap.TweenVars,
        );
      });

      gsap.from(".programs-home-footer > *", {
        autoAlpha: 0,
        y: 24,
        stagger: .1,
        duration: .65,
        scrollTrigger: {
          trigger: ".programs-home-footer",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="programs-home" ref={root}>
      <header className="programs-home-heading">
        <p>05 / PROGRAMS</p>
        <div>
          <span>HOW BTP WALKS WITH PASTORS&apos; CHILDREN</span>
          <h2>GROWTH THROUGH<br /><em>REAL COMMUNITY.</em></h2>
        </div>
      </header>

      <div className="programs-editorial-list">
        {programs.map((program, index) => (
          <article className="program-editorial-row" key={program.id}>
            <div className="program-editorial-copy">
              <span className="program-reveal">
                {String(index + 1).padStart(2, "0")} / {String(programs.length).padStart(2, "0")}
              </span>
              <h3 className="program-reveal">{program.title}</h3>
              <p className="program-reveal">{program.description}</p>
            </div>

            <div className="program-editorial-image">
              <div className="program-registry-visual">
                <RegistryImage
                  imageId={`IMG-PROGRAM-${String(index + 1).padStart(3, "0")}`}
                  placeholderLabel={program.title.toUpperCase()}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="programs-home-footer">
        <p>Explore the ministry&apos;s program areas in more detail.</p>
        <Link to="/programs">
          View all programs <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

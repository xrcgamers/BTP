import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import "../../styles/home-section-transitions.css";

const selectors = [
  ".who-we-are",
  ".foundations",
  ".programs-home",
  ".moments-gallery",
  ".upcoming-events",
  ".stories-home",
  ".get-involved-home",
  ".donate-home",
];

export default function HomeSectionTransitions() {
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!layer.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const sections = selectors
        .map((selector) => document.querySelector<HTMLElement>(selector))
        .filter((section): section is HTMLElement => Boolean(section));

      sections.forEach((section, index) => {
        gsap.fromTo(
          section,
          { "--btp-section-entry": "0%" },
          {
            "--btp-section-entry": "100%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 94%",
              end: "top 54%",
              scrub: .65,
            },
          } as gsap.TweenVars,
        );

        if (index > 0) {
          gsap.fromTo(
            section,
            { "--btp-section-shift": "14px" },
            {
              "--btp-section-shift": "0px",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top 72%",
                scrub: .7,
              },
            } as gsap.TweenVars,
          );
        }
      });

      const transformation = document.querySelector<HTMLElement>(".transformation");
      const who = document.querySelector<HTMLElement>(".who-we-are");

      if (transformation && who) {
        gsap.fromTo(
          ".btp-transition-line",
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: who,
              start: "top 98%",
              end: "top 55%",
              scrub: .7,
            },
          },
        );

        gsap.fromTo(
          ".btp-transition-orbit",
          { xPercent: -120, rotate: -18, autoAlpha: 0 },
          {
            xPercent: 0,
            rotate: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: who,
              start: "top 100%",
              end: "top 58%",
              scrub: .8,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="btp-home-transition-layer" ref={layer} aria-hidden="true">
      <span className="btp-transition-line" />
      <span className="btp-transition-orbit" />
    </div>
  );
}

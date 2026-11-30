import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../animation/gsap";
import { foundations } from "../../data/foundations";
import BtpPath from "../ui/BtpPath";
import RegistryImage from "../ui/RegistryImage";
import "../../styles/program-foundation-images.css";
import "../../styles/foundations-mobile-animation.css";

const foundationImages = [
  "IMG-HOME-FOUNDATION-001",
  "IMG-HOME-FOUNDATION-002",
  "IMG-HOME-FOUNDATION-001",
  "IMG-HOME-FOUNDATION-002",
  "IMG-HOME-FOUNDATION-003",
];

export default function FiveFoundations() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    /* EXISTING DESKTOP ANIMATION — PRESERVED */
    mm.add("(min-width: 901px)", () => {
      const stages = gsap.utils.toArray<HTMLElement>(".foundation-stage");
      const nodes = gsap.utils.toArray<HTMLElement>(".foundation-node");
      const path = root.current?.querySelector(".btp-path-active");

      if (!root.current || stages.length === 0) return;

      gsap.set(stages.slice(1), { autoAlpha: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=3800",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      if (path) {
        const length = (path as SVGPathElement).getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        timeline.to(path, { strokeDashoffset: 0, duration: 5, ease: "none" }, 0);
      }

      stages.forEach((stage, index) => {
        if (index === 0) {
          timeline.to(nodes[index], { scale: 1.2, duration: .35 }, 0);
          return;
        }

        timeline
          .to(stages[index - 1], { autoAlpha: 0, duration: .35 }, index)
          .to(stage, { autoAlpha: 1, duration: .45 }, index)
          .to(nodes[index], { scale: 1.2, duration: .35 }, index);
      });
    });

    /* MOBILE / TABLET — PURPOSE-BUILT SCROLL JOURNEY */
    mm.add("(max-width: 900px)", () => {
      if (!root.current) return;

      const mobile = root.current.querySelector<HTMLElement>(".foundations-mobile");
      const line = root.current.querySelector<HTMLElement>(".foundations-mobile-path");
      const articles = gsap.utils.toArray<HTMLElement>(".foundations-mobile article");

      if (!mobile || articles.length === 0) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set([line, ...articles], { clearProps: "all" });
        return;
      }

      /* Header arrival */
      gsap.from(".foundations-mobile header > *", {
        autoAlpha: 0,
        y: 34,
        duration: .8,
        stagger: .12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: mobile,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      /* The vertical BTP journey grows with the section scroll. */
      if (line) {
        gsap.set(line, { scaleY: 0, transformOrigin: "top center" });

        gsap.to(line, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mobile,
            start: "top 64%",
            end: "bottom 78%",
            scrub: .55,
          },
        });
      }

      articles.forEach((article, index) => {
        const marker = article.querySelector<HTMLElement>(":scope > span");
        const image = article.querySelector<HTMLElement>(".foundation-mobile-image");
        const visual = image?.querySelector<HTMLElement>(".registry-image");
        const title = article.querySelector<HTMLElement>("h3");
        const copy = article.querySelector<HTMLElement>("p");

        /* Each chapter gets a different entrance direction. */
        const x = index % 2 === 0 ? 24 : -24;

        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: article,
            start: "top 76%",
            end: "top 43%",
            scrub: .7,
          },
        });

        if (marker) {
          reveal.fromTo(
            marker,
            { scale: .55, autoAlpha: .35 },
            { scale: 1.12, autoAlpha: 1, duration: .28, ease: "back.out(2)" },
            0,
          );
        }

        if (image) {
          reveal.fromTo(
            image,
            {
              clipPath: index % 2 === 0
                ? "inset(0 100% 0 0)"
                : "inset(0 0 0 100%)",
              x,
            },
            {
              clipPath: "inset(0 0% 0 0)",
              x: 0,
              duration: .8,
              ease: "power2.out",
            },
            .05,
          );
        }

        if (visual) {
          reveal.fromTo(
            visual,
            { scale: 1.12, yPercent: -4 },
            { scale: 1.02, yPercent: 0, duration: .95, ease: "power2.out" },
            .05,
          );
        }

        if (title) {
          reveal.fromTo(
            title,
            { autoAlpha: 0, y: 42, rotate: .6 },
            { autoAlpha: 1, y: 0, rotate: 0, duration: .55, ease: "power3.out" },
            .32,
          );
        }

        if (copy) {
          reveal.fromTo(
            copy,
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: .5, ease: "power2.out" },
            .44,
          );
        }

        /* Gentle image movement while the chapter passes the viewport. */
        if (visual) {
          gsap.fromTo(
            visual,
            { yPercent: -3 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: article,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, { scope: root });

  return (
    <section className="foundations-home" ref={root}>
      <div className="foundations-desktop">
        <header className="foundations-heading">
          <p>04 / FIVE FOUNDATIONS</p>
          <span>A CONNECTED JOURNEY</span>
        </header>

        <div className="foundations-stage-area">
          {foundations.map((foundation, index) => (
            <article className="foundation-stage" key={foundation.id}>
              <div className="foundation-stage-copy">
                <span>0{index + 1}</span>
                <h2>{foundation.title}</h2>
                <p>{foundation.description}</p>
              </div>

              <div className="foundation-stage-image">
                <RegistryImage
                  imageId={foundationImages[index]}
                  placeholderLabel={foundation.title.toUpperCase()}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="foundations-path-wrap" aria-hidden="true">
          <BtpPath className="foundations-path" />
          <div className="foundation-nodes">
            {foundations.map((foundation, index) => (
              <span className="foundation-node" key={foundation.id}>
                <i />
                <b>0{index + 1}</b>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="foundations-mobile">
        <header>
          <p>04 / FIVE FOUNDATIONS</p>
          <h2>ONE CONNECTED<br />JOURNEY.</h2>
        </header>

        <div className="foundations-mobile-path" aria-hidden="true" />

        {foundations.map((foundation, index) => (
          <article key={foundation.id}>
            <span>0{index + 1}</span>
            <div className="foundation-mobile-image">
              <RegistryImage
                imageId={foundationImages[index]}
                placeholderLabel={foundation.title.toUpperCase()}
              />
            </div>
            <h3>{foundation.title}</h3>
            <p>{foundation.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

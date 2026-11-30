import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import RegistryImage from "../ui/RegistryImage";
import "../../styles/hero-animation-restore.css";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  const handleDiscover = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const target = document.getElementById("transformation");
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    /*
     * Scroll to the exact document position where Transformation begins.
     * This lets ScrollTrigger enter its PRESSURE starting state naturally,
     * rather than jumping into the pinned timeline.
     */
    const targetY =
      target.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: targetY,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  useGSAP(() => {
    const section = root.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /*
       * IMPORTANT:
       * RegistryImage is only the CONTENT of .hero-photo.
       * The original .hero-photo container remains the animation surface.
       */
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".hero-kicker", {
          autoAlpha: 0,
          y: 12,
          duration: 0.4,
        })
        .from(
          ".hero-word-inner",
          {
            yPercent: 112,
            duration: 0.82,
            stagger: 0.09,
          },
          "-=0.12",
        )
        .from(
          ".hero-photo",
          {
            clipPath: "inset(50% 0 50% 0)",
            scale: 0.94,
            duration: 1.05,
            ease: "power4.inOut",
          },
          "-=0.72",
        )
        .from(
          ".hero-photo-content",
          {
            scale: 1.12,
            duration: 1.25,
            ease: "power3.out",
          },
          "<",
        )
        .from(
          ".hero-rule",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.72,
          },
          "-=0.62",
        )
        .from(
          ".hero-bottom-copy",
          {
            autoAlpha: 0,
            y: 14,
            duration: 0.48,
            stagger: 0.06,
          },
          "-=0.42",
        )
        .from(
          ".hero-accent",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.55,
            stagger: 0.08,
          },
          "-=0.55",
        );

      const scroll = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      scroll
        .to(
          ".hero-photo",
          {
            xPercent: -5,
            yPercent: 10,
            width: "clamp(290px, 34vw, 620px)",
            height: "clamp(390px, 66vh, 760px)",
            ease: "none",
          },
          0,
        )
        .to(
          ".hero-photo-content",
          {
            scale: 1.06,
            yPercent: 5,
            ease: "none",
          },
          0,
        )
        .to(".hero-word-behind", { xPercent: -5, ease: "none" }, 0)
        .to(".hero-word-the", { xPercent: 5, ease: "none" }, 0)
        .to(".hero-word-pulpit", { xPercent: -2, ease: "none" }, 0);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        [
          ".hero-kicker",
          ".hero-word-inner",
          ".hero-photo",
          ".hero-photo-content",
          ".hero-rule",
          ".hero-bottom-copy",
          ".hero-accent",
        ],
        { clearProps: "all" },
      );
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="cinematic-hero" ref={root}>
      <div className="hero-grid" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      <div className="hero-kicker">
        <span className="hero-kicker-dot" />
        Behind The Pulpit Ministry
      </div>

      <h1 className="hero-title">
        <span className="hero-word hero-word-behind">
          <span className="hero-word-inner">BEHIND</span>
        </span>
        <span className="hero-word hero-word-the">
          <span className="hero-word-inner">THE</span>
        </span>
        <span className="hero-word hero-word-pulpit">
          <span className="hero-word-inner">PULPIT</span>
        </span>
      </h1>

      <figure className="hero-photo">
        <div className="hero-photo-content">
          <RegistryImage
            imageId="IMG-HOME-HERO-001"
            className="hero-photo-image"
            priority
            placeholderLabel="HERO PHOTOGRAPH"
          />
        </div>
      </figure>

      <div className="hero-bottom">
        <div className="hero-rule" />
        <p className="hero-meta hero-bottom-copy">
          From Pressure to Identity,<br />
          Healing &amp; Purpose.
        </p>
        <a
          className="hero-scroll hero-bottom-copy"
          href="#transformation"
          onClick={handleDiscover}
        >
          <span>Discover</span>
          <ArrowDown size={15} />
        </a>
      </div>

      <span className="hero-accent hero-accent-blue" aria-hidden="true" />
      <span className="hero-accent hero-accent-orange" aria-hidden="true" />
    </section>
  );
}

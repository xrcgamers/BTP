import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import "../../styles/home-motion-closing.css";
// DonateSection.tsx
import "../../styles/mobile-involved-donate.css";

export default function DonateSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 82%",
          end: "top 25%",
          scrub: .8,
        },
      });

      tl
        .from(".donate-home-number", { autoAlpha: 0, x: -36, duration: .25 }, 0)
        .from(".donate-home-main > p:first-child", { autoAlpha: 0, y: 22, duration: .25 }, .06)
        .from(".donate-home-main h2", {
          autoAlpha: 0,
          yPercent: 35,
          scale: .94,
          transformOrigin: "left bottom",
          duration: .7,
          ease: "power3.out",
        }, .12)
        .from(".donate-home-main h2 em", {
          xPercent: 10,
          duration: .55,
          ease: "power2.out",
        }, .3)
        .from(".donate-home-copy", { autoAlpha: 0, y: 28, duration: .4 }, .42)
        .from(".donate-home-main a", { autoAlpha: 0, y: 18, scale: .96, duration: .35 }, .52)
        .fromTo(".donate-home-line",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: .75, ease: "none" },
          .18
        );

      gsap.to(".donate-home-main h2", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="donate-home" id="donate" ref={root}>
      <div className="donate-home-number">10 / SUPPORT THE MISSION</div>

      <div className="donate-home-main">
        <p>GIVE WITH PURPOSE</p>
        <h2>
          SUPPORT THE<br />
          <em>JOURNEY.</em>
        </h2>

        <p className="donate-home-copy">
          Support Behind The Pulpit Ministry as it nurtures, equips and walks
          with pastors&apos; children through discipleship, fellowship,
          mentorship and ministry development.
        </p>

        <Link to="/donate">
          Give securely
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="donate-home-line" aria-hidden="true" />
    </section>
  );
}

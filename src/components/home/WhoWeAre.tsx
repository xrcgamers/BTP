import { Link } from "react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import "../../styles/home-motion-who-programs.css";

export default function WhoWeAre() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 76%",
          end: "top 34%",
          scrub: .7,
        },
      });

      intro
        .from(".who-index", { autoAlpha: 0, x: -32, duration: .35 }, 0)
        .from(".who-kicker", { autoAlpha: 0, y: 22, duration: .3 }, .08)
        .from(".who-main h2", {
          autoAlpha: 0,
          yPercent: 24,
          skewY: 2,
          duration: .75,
          ease: "power3.out",
        }, .12)
        .from(".who-main h2 span", {
          backgroundSize: "0% 100%",
          duration: .8,
          ease: "power2.out",
        }, .35);

      gsap.from(".who-details > div", {
        autoAlpha: 0,
        y: 42,
        stagger: .14,
        duration: .75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".who-details",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".who-link", {
        autoAlpha: 0,
        x: -20,
        duration: .55,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".who-details",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="who-we-are" id="about" ref={root}>
      <div className="who-index">03 / WHO WE ARE</div>

      <div className="who-main">
        <p className="who-kicker">A CHRIST-CENTERED MINISTRY</p>
        <h2>
          A PLACE FOR PASTORS&apos; CHILDREN TO FIND
          <span> IDENTITY, HEALING &amp; PURPOSE.</span>
        </h2>
      </div>

      <div className="who-details">
        <div>
          <span>VISION</span>
          <p>
            Pastors&apos; children restored to wholeness, rooted in Christ,
            secure in identity and empowered in their God-given purpose.
          </p>
        </div>

        <div>
          <span>MISSION</span>
          <p>
            To nurture and equip pastors&apos; children for resilience,
            courage, commitment, identity, calling and effective Gospel ministry.
          </p>
        </div>

        <Link to="/about" className="who-link">
          Discover BTP <b>→</b>
        </Link>
      </div>
    </section>
  );
}

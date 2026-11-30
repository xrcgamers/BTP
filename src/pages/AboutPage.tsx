import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../animation/gsap";
import { foundations } from "../data/foundations";
import { leadership } from "../data/leadership";
import RegistryImage from "../components/ui/RegistryImage";
import "../styles/about.css";
import "../styles/about-motion.css";

export default function AboutPage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const page = root.current;
    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".about-hero .eyebrow", {
          autoAlpha: 0,
          y: 12,
          duration: 0.45,
        })
        .from(
          ".about-hero h1",
          {
            autoAlpha: 0,
            yPercent: 16,
            duration: 0.9,
            ease: "power4.out",
          },
          "-=0.2",
        )
        .from(
          ".about-hero-copy > *",
          {
            autoAlpha: 0,
            y: 24,
            duration: 0.65,
            stagger: 0.1,
          },
          "-=0.48",
        );

      gsap.from(".about-story > p", {
        scrollTrigger: {
          trigger: ".about-story",
          start: "top 78%",
        },
        autoAlpha: 0,
        x: -22,
        duration: 0.65,
      });

      gsap.from(".about-story h2", {
        scrollTrigger: {
          trigger: ".about-story",
          start: "top 72%",
        },
        autoAlpha: 0,
        y: 55,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(".about-story div > p", {
        scrollTrigger: {
          trigger: ".about-story",
          start: "top 60%",
        },
        autoAlpha: 0,
        y: 24,
        duration: 0.65,
        stagger: 0.12,
      });

      gsap.utils.toArray<HTMLElement>(".about-vision article").forEach(
        (article, index) => {
          const title = article.querySelector("h2");
          const copy = article.querySelector("p");
          const label = article.querySelector("span");

          gsap.from([label, title, copy], {
            scrollTrigger: {
              trigger: article,
              start: "top 78%",
            },
            autoAlpha: 0,
            y: index === 0 ? 30 : 42,
            duration: 0.72,
            stagger: 0.09,
            ease: "power3.out",
          });
        },
      );

      gsap.from(".about-target-number", {
        scrollTrigger: {
          trigger: ".about-target",
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.8,
        },
        scale: 0.72,
        autoAlpha: 0.25,
        transformOrigin: "left center",
        ease: "none",
      });

      gsap.from(".about-target > div:last-child > *", {
        scrollTrigger: {
          trigger: ".about-target",
          start: "top 68%",
        },
        autoAlpha: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.09,
      });

      gsap.from(".about-foundations header > *", {
        scrollTrigger: {
          trigger: ".about-foundations",
          start: "top 75%",
        },
        autoAlpha: 0,
        y: 30,
        duration: 0.72,
        stagger: 0.1,
      });

      gsap.utils.toArray<HTMLElement>(".about-foundations article").forEach(
        (row) => {
          gsap.from(row.children, {
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
            },
            autoAlpha: 0,
            y: 20,
            duration: 0.58,
            stagger: 0.055,
            ease: "power2.out",
          });
        },
      );

      gsap.from(".about-leadership header > *", {
        scrollTrigger: {
          trigger: ".about-leadership",
          start: "top 76%",
        },
        autoAlpha: 0,
        y: 32,
        duration: 0.72,
        stagger: 0.09,
      });

      gsap.utils.toArray<HTMLElement>(".leadership-list article").forEach(
        (row) => {
          const portrait = row.querySelector(".leader-portrait");
          const info = row.querySelector(".leader-info");
          const index = row.querySelector(".leader-index");

          gsap.from(index, {
            scrollTrigger: { trigger: row, start: "top 86%" },
            autoAlpha: 0,
            x: -12,
            duration: 0.45,
          });

          gsap.from(portrait, {
            scrollTrigger: { trigger: row, start: "top 84%" },
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            scale: 0.96,
            duration: 0.8,
            ease: "power3.inOut",
          });

          gsap.from(info, {
            scrollTrigger: { trigger: row, start: "top 82%" },
            autoAlpha: 0,
            y: 28,
            duration: 0.68,
            ease: "power3.out",
          });
        },
      );

      const future = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-future",
          start: "top 72%",
        },
      });

      future
        .from(".about-future > p:first-child", {
          autoAlpha: 0,
          y: 16,
          duration: 0.5,
        })
        .from(
          ".about-future > div > *",
          {
            autoAlpha: 0,
            x: -24,
            duration: 0.6,
            stagger: 0.09,
            ease: "power3.out",
          },
          "-=0.22",
        )
        .from(
          ".about-future > p:last-child",
          {
            autoAlpha: 0,
            y: 22,
            duration: 0.6,
          },
          "-=0.25",
        );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(
        [
          ".about-hero *",
          ".about-story *",
          ".about-vision *",
          ".about-target *",
          ".about-foundations *",
          ".about-leadership *",
          ".about-future *",
        ],
        { clearProps: "all" },
      );
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <main className="about-page about-page-motion" ref={root}>
      <header className="about-hero">
        <p className="eyebrow">About BTP</p>
        <h1>BEHIND<br />THE PULPIT.</h1>
        <div className="about-hero-copy">
          <span>RESTORATION / DISCIPLESHIP / EMPOWERMENT</span>
          <p>
            Behind The Pulpit Ministry is a Christ-centered ministry dedicated
            to the restoration, discipleship, and empowerment of pastors&apos;
            children (PKs).
          </p>
        </div>
      </header>

      <section className="about-story">
        <p>01 / WHY BTP EXISTS</p>
        <div>
          <h2>BEHIND PUBLIC<br />MINISTRY ARE<br /><em>REAL LIVES.</em></h2>
          <p>
            While pastors and ministers serve publicly, their children can
            experience unique pressures behind the scenes — expectations to be
            perfect, to know everything, or to live according to an image
            created by others.
          </p>
          <p>
            BTP exists to create a safe and intentional environment where
            pastors&apos; children can be seen, heard, discipled, encouraged,
            and restored — moving beyond pressure and expectations toward
            identity, healing, spiritual maturity, and purpose.
          </p>
        </div>
      </section>

      <section className="about-vision">
        <article><span>02 / VISION</span><h2>RESTORED TO<br />WHOLENESS.</h2><p>To see pastors&apos; children restored to wholeness, rooted in Christ, secure in their identity, and empowered to walk boldly in their God-given purpose.</p></article>
        <article><span>03 / MISSION</span><h2>ROOTED.<br />EQUIPPED.</h2><p>To nurture and equip pastors&apos; children to develop resilience, courage, and an unwavering commitment to God and His work, while empowering them to discover their identity, embrace their calling, and grow into strong and effective ministers of the Gospel.</p></article>
      </section>

      <section className="about-target">
        <div className="about-target-number">20+</div>
        <div><span>WHO WE SERVE</span><h2>PASTORS&apos; CHILDREN<br />AGED 20 AND ABOVE.</h2><p>BTP seeks to walk with pastors&apos; children at a stage where questions of personal faith, identity, purpose, calling, responsibility and leadership become increasingly important.</p></div>
      </section>

      <section className="about-foundations">
        <header><p>04 / FOUNDATION</p><h2>FIVE AREAS.<br />ONE JOURNEY.</h2></header>
        <div>{foundations.map((foundation,index)=><article key={foundation.id}><span>0{index+1}</span><h3>{foundation.title}</h3><p>{foundation.description}</p><ArrowDownRight size={18}/></article>)}</div>
      </section>

      <section className="about-leadership">
        <header><p>05 / LEADERSHIP BOARD</p><h2>THE PEOPLE<br />COORDINATING<br /><em>THE VISION.</em></h2><p>The Leadership Board provides the structure through which the ministry&apos;s vision, programs and responsibilities are coordinated.</p></header>
        <div className="leadership-list">
          {leadership.map((leader,index)=>(
            <article key={leader.id}>
              <div className="leader-index">0{index+1}</div>
              <div className="leader-portrait">
                {leader.imageId ? (
                  <RegistryImage imageId={leader.imageId} placeholderLabel="LEADERSHIP PORTRAIT" />
                ) : (
                  <div className="leader-photo-pending">PORTRAIT<br/>TO BE ADDED</div>
                )}
              </div>
              <div className="leader-info"><p>{leader.role}</p><h3>{leader.name}</h3><div className="leader-description">{leader.description}</div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-future">
        <p>06 / STRATEGIC DIRECTION</p>
        <div><span>UGANDA</span><i>→</i><span>AFRICA</span><i>→</i><span>WORLD</span></div>
        <p>BTP aims to grow into a strong and far-reaching ministry serving pastors&apos; children across Uganda, Africa, and ultimately the world.</p>
      </section>
    </main>
  );
}

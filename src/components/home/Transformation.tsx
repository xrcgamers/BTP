import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animation/gsap";
import { getMotionProfile } from "../../animation/motionProfile";
import "../../styles/mobile-transformation-foundations.css";
import "../../styles/mobile-pressure-word-fix.css";

const stages = [
  { number:"01", key:"PRESSURE", title:"PRESSURE", copy:"Expectations can become heavy when identity is shaped by the pulpit before it is personally understood." },
  { number:"02", key:"IDENTITY", title:"IDENTITY", copy:"A secure identity in Christ creates room to live beyond labels and inherited expectations." },
  { number:"03", key:"HEALING", title:"HEALING", copy:"Restoration creates space for hidden struggles to be met with discipleship, support and grace." },
  { number:"04", key:"PURPOSE", title:"PURPOSE", copy:"Personal conviction, practical skills and leadership help turn potential into purposeful service." },
] as const;

export default function Transformation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;
    const profile = getMotionProfile();

    if (profile === "reduced") {
      gsap.set(".trans-stage", { opacity: 1 });
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const stageEls = gsap.utils.toArray<HTMLElement>(".trans-stage");
      const progress = root.current!.querySelector<HTMLElement>(".trans-progress-fill");
      const path = root.current!.querySelector<HTMLElement>(".trans-path");

      gsap.set(stageEls, { autoAlpha: 0 });
      gsap.set(stageEls[0], { autoAlpha: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=3600",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      stages.forEach((_, index) => {
        if (index === 0) return;
        const previous = stageEls[index - 1];
        const current = stageEls[index];
        tl.to(previous, { autoAlpha: 0, y: -26, duration: 0.25 }, index - 0.35)
          .fromTo(current, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.35 }, index - 0.1);
      });

      if (progress) {
        gsap.fromTo(progress, { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=3600", scrub: true },
        });
      }

      if (path) {
        gsap.to(path, {
          rotate: 12, scale: 1.12, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=3600", scrub: true },
        });
      }
    });

    mm.add("(max-width: 900px)", () => {
      const stagesMobile = gsap.utils.toArray<HTMLElement>(".trans-stage-mobile");

      stagesMobile.forEach((stage) => {
        const number = stage.querySelector(":scope > span");
        const label = stage.querySelector(":scope > p:not(.trans-copy)");
        const title = stage.querySelector("h2");
        const line = stage.querySelector(".trans-mobile-line");
        const copy = stage.querySelector(".trans-copy");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 84%",
            end: "top 42%",
            scrub: profile === "balanced" ? .55 : .7,
          },
        });

        if (number) tl.from(number, { autoAlpha:0, x:-18, duration:.18 }, 0);
        if (label) tl.from(label, { autoAlpha:0, y:16, duration:.2 }, .05);
        if (title) tl.from(title, { autoAlpha:0, yPercent:24, scale:.965, duration:.5, ease:"power3.out" }, .08);
        if (line) tl.from(line, { scaleX:0, transformOrigin:"left center", duration:.45, ease:"power2.inOut" }, .2);
        if (copy) tl.from(copy, { autoAlpha:0, y:22, duration:.3 }, .32);
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="transformation" className="transformation">
      <div className="trans-desktop">
        <div className="trans-topline"><span>02 / TRANSFORMATION</span><span>THE JOURNEY</span></div>
        <div className="trans-stage-wrap">
          {stages.map((stage,index)=>(
            <article className="trans-stage" key={stage.key}>
              <div className="trans-number">{stage.number}</div>
              <div><p className="trans-label">{stage.key}</p><h2>{stage.title}</h2><p className="trans-copy">{stage.copy}</p></div>
              <div className={`trans-symbol trans-symbol-${index+1}`} aria-hidden="true">
                {index===0&&"////"}{index===1&&"○"}{index===2&&"⌁"}{index===3&&"→"}
              </div>
            </article>
          ))}
        </div>
        <div className="trans-progress"><div className="trans-progress-fill"/></div>
        <div className="trans-path" aria-hidden="true"><span/><span/><span/></div>
      </div>

      <div className="trans-mobile">
        <div className="trans-topline"><span>02 / TRANSFORMATION</span><span>THE JOURNEY</span></div>
        {stages.map(stage=>(
          <article className="trans-stage-mobile" key={stage.key}>
            <span>{stage.number}</span><p>{stage.key}</p><h2>{stage.title}</h2>
            <div className="trans-mobile-line"/><p className="trans-copy">{stage.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

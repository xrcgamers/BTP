import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "../../animation/gsap";
import { galleryItems, type GalleryItem } from "../../data/gallery";
import RegistryImage from "../ui/RegistryImage";
import "../../styles/gallery-upgrade.css";
import "../../styles/interaction-polish.css";
import "../../styles/mobile-programs-gallery.css";

export default function MomentsGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const pointerRef = useRef({
    down: false,
    x: 0,
    startX: 0,
    moved: false,
    velocity: 0,
    time: 0,
  });
  const closeRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = [...galleryItems, ...galleryItems];

  function pauseLoop() {
    loopRef.current?.pause();
  }

  function resumeLoop(delay = 0) {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => loopRef.current?.play(), delay);
  }

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || galleryItems.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced) {
      loopRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 48,
        ease: "none",
        repeat: -1,
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pauseLoop();
        else if (!active) resumeLoop(150);
      },
      { threshold: 0.08 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      loopRef.current?.kill();
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (active) {
      pauseLoop();
      document.documentElement.classList.add("gallery-open");
      window.requestAnimationFrame(() => closeRef.current?.focus());
    } else {
      document.documentElement.classList.remove("gallery-open");
      resumeLoop(350);
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    if (active) window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.classList.remove("gallery-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  function pointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") return;
    const track = trackRef.current;
    if (!track) return;

    pointerRef.current = {
      down: true,
      x: event.clientX,
      startX: event.clientX,
      moved: false,
      velocity: 0,
      time: performance.now(),
    };

    pauseLoop();
    track.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointerRef.current.down || event.pointerType === "mouse") return;
    const track = trackRef.current;
    if (!track) return;

    const now = performance.now();
    const delta = event.clientX - pointerRef.current.x;
    const elapsed = Math.max(16, now - pointerRef.current.time);

    pointerRef.current.velocity = delta / elapsed;
    pointerRef.current.x = event.clientX;
    pointerRef.current.time = now;

    if (Math.abs(event.clientX - pointerRef.current.startX) > 7) {
      pointerRef.current.moved = true;
    }

    const currentX = Number(gsap.getProperty(track, "x")) || 0;
    gsap.set(track, { x: currentX + delta });
  }

  function pointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") return;
    const track = trackRef.current;
    pointerRef.current.down = false;

    if (track && Math.abs(pointerRef.current.velocity) > .08) {
      const currentX = Number(gsap.getProperty(track, "x")) || 0;
      gsap.to(track, {
        x: currentX + pointerRef.current.velocity * 240,
        duration: .75,
        ease: "power3.out",
        overwrite: "auto",
        onComplete: () => resumeLoop(650),
      });
    } else {
      resumeLoop(900);
    }
  }

  function openItem(item: GalleryItem) {
    if (pointerRef.current.moved) {
      pointerRef.current.moved = false;
      return;
    }
    setActive(item);
  }

  return (
    <section className="moments-gallery moments-gallery-v2 moments-gallery-polished" ref={sectionRef}>
      <header className="moments-heading">
        <p>06 / MOMENTS</p>
        <h2>MOMENTS BEHIND<br />THE <em>PULPIT.</em></h2>
      </header>

      <div
        className="moments-viewport"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
      >
        <div className="moments-track" ref={trackRef}>
          {items.map((item, index) => {
            const duplicate = index >= galleryItems.length;
            return (
              <button
                className="moment-item"
                key={`${item.id}-${index}`}
                type="button"
                aria-hidden={duplicate || undefined}
                tabIndex={duplicate ? -1 : 0}
                onMouseEnter={() => pauseLoop()}
                onMouseLeave={() => resumeLoop(250)}
                onFocus={() => pauseLoop()}
                onBlur={() => resumeLoop(250)}
                onClick={() => !duplicate && openItem(item)}
              >
                <RegistryImage imageId={item.imageId} placeholderLabel="BTP MOMENT" />
                <span className="moment-view" aria-hidden="true">VIEW</span>
              </button>
            );
          })}
        </div>
      </div>

      {active && (
        <div
          className="moment-lightbox gallery-lightbox-v2"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setActive(null)}
        >
          <button
            ref={closeRef}
            className="moment-close"
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close image"
          >
            <X size={22} />
          </button>
          <div className="gallery-lightbox-image" onClick={(e) => e.stopPropagation()}>
            <RegistryImage imageId={active.imageId} placeholderLabel="BTP MOMENT" />
          </div>
        </div>
      )}
    </section>
  );
}

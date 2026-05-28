import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import "./Hero.css";

export default function Hero() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const shapesRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-word", { y: 0, autoAlpha: 1 });
        gsap.set(subtitleRef.current, { y: 0, autoAlpha: 1 });
        gsap.set(ctaRef.current, { y: 0, autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        const words = headlineRef.current?.querySelectorAll(".hero-word");
        if (words?.length) {
          tl.from(
            words,
            { y: 120, autoAlpha: 0, rotateX: -25, stagger: 0.12, duration: 1 },
            0.2
          );
        }

        tl.from(
          subtitleRef.current,
          { y: 40, autoAlpha: 0, duration: 0.8 },
          "-=0.4"
        );

        tl.from(
          ctaRef.current,
          { y: 30, autoAlpha: 0, duration: 0.6 },
          "-=0.3"
        );

        shapesRef.current.forEach((shape, i) => {
          if (!shape) return;
          gsap.to(shape, {
            y: -30 + Math.random() * 60,
            x: -20 + Math.random() * 40,
            rotation: i % 2 === 0 ? 360 : -360,
            duration: 8 + i * 2,
            ease: "none",
            repeat: -1,
            yoyo: true,
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={containerRef}>
      <div className="hero-shapes">
        <div
          className="shape shape-square"
          ref={(el) => (shapesRef.current[0] = el)}
        />
        <div
          className="shape shape-diamond"
          ref={(el) => (shapesRef.current[1] = el)}
        />
        <div
          className="shape shape-dot"
          ref={(el) => (shapesRef.current[2] = el)}
        />
        <div
          className="shape shape-ring"
          ref={(el) => (shapesRef.current[3] = el)}
        />
      </div>

      <div className="hero-bg" />

      <div className="hero-content container">
        <span className="section-label">Est. 2026</span>

        <h1 className="hero-headline" ref={headlineRef}>
          <span className="hero-word">创意</span>
          <span className="hero-word">驱动</span>
          <span className="hero-word">数字</span>
          <span className="hero-word hero-word--gold">未来</span>
        </h1>

        <p className="hero-subtitle" ref={subtitleRef}>
          我们融合策略、设计与技术，打造令人难忘的数字品牌体验。
          <br />
          从品牌定位到产品落地，赋能下一代先锋企业。
        </p>

        <div className="hero-cta" ref={ctaRef}>
          <a href="#showcase" className="btn-primary">
            探索作品
            <span className="btn-arrow">→</span>
          </a>
          <a href="#cta" className="btn-outline">
            联系我们
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Cta.css";

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const bgRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(contentRef.current?.children || [], { y: 0, autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(bgRef.current, {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        gsap.from(contentRef.current?.children || [], {
          y: 60,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta" id="cta" ref={sectionRef}>
      <div className="cta-bg" ref={bgRef}>
        <div className="cta-gradient" />
        <div className="cta-grid" />
      </div>

      <div className="cta-content container" ref={contentRef}>
        <span className="section-label">开始合作</span>
        <h2 className="cta-title">
          让创意照进现实
          <br />
          让我们聊聊你的下一个项目
        </h2>
        <p className="cta-text">
          无论是品牌重塑、数字产品设计，还是创意技术探索，我们都期待与你携手。
        </p>
        <a href="mailto:hello@nexus.demo" className="cta-btn">
          <span>开启对话</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10H16M16 10L11 5M16 10L11 15"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  );
}

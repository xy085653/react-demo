import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Showcase.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Aether 品牌重塑",
    category: "品牌策略 / 视觉识别",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    accent: "#4A6CF7",
  },
  {
    title: "Verdant 数字平台",
    category: "UX / UI 设计",
    gradient: "linear-gradient(135deg, #1c1c1c 0%, #2d2d2d 50%, #3d3d3d 100%)",
    accent: "#C9A96E",
  },
  {
    title: "Pulse 交互装置",
    category: "创意技术 / WebGL",
    gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a0a0a 50%, #2d1515 100%)",
    accent: "#e17055",
  },
  {
    title: "Helios 视觉系统",
    category: "动态设计 / 品牌规范",
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #0d1a0d 50%, #1a0d1a 100%)",
    accent: "#6B3FA0",
  },
];

export default function Showcase() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(headerRef.current, { y: 0, autoAlpha: 1 });
        gsap.set(cardsRef.current, {
          y: 0,
          autoAlpha: 1,
          clipPath: "inset(0)",
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(headerRef.current, { y: 60, autoAlpha: 0, duration: 0.8 }).from(
          cardsRef.current,
          {
            y: 100,
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            stagger: 0.2,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.4"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="showcase" id="showcase" ref={sectionRef}>
      <div className="container">
        <div className="showcase-header" ref={headerRef}>
          <span className="section-label">精选案例</span>
          <h2 className="section-title">我们的作品</h2>
          <p className="section-subtitle">
            每个项目都是一次全力以赴的探索，用创意与匠心为客户创造真实价值。
          </p>
        </div>

        <div className="showcase-grid">
          {projects.map((p, i) => (
            <div
              className="showcase-card"
              key={p.title}
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <div
                className="showcase-visual"
                style={{ background: p.gradient }}
              >
                <div className="showcase-glow" style={{ background: p.accent }} />
                <div className="showcase-pattern">
                  {Array.from({ length: 6 }).map((_, j) => (
                    <div
                      key={j}
                      className="pattern-line"
                      style={{
                        top: `${15 + j * 14}%`,
                        left: `${10 + (j % 3) * 30}%`,
                        width: `${40 + (j % 2) * 20}%`,
                      }}
                    />
                  ))}
                </div>
                <span className="showcase-number">0{i + 1}</span>
              </div>
              <div className="showcase-info">
                <span className="showcase-category">{p.category}</span>
                <h3 className="showcase-title">{p.title}</h3>
                <a href="#" className="showcase-link">
                  查看详情 →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

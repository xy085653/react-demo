import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Process.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "深度洞察",
    desc: "通过深入的市场调研与用户分析，精准把握品牌核心问题与机遇。",
  },
  {
    number: "02",
    title: "策略构建",
    desc: "基于洞察制定清晰的品牌战略与执行路径，确保方向明确、步调一致。",
  },
  {
    number: "03",
    title: "创意落地",
    desc: "将策略转化为视觉语言与交互体验，用设计的力量传达品牌价值。",
  },
  {
    number: "04",
    title: "持续优化",
    desc: "上线后持续追踪数据反馈，迭代优化，确保品牌始终保持竞争力。",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stepsRef = useRef([]);
  const lineRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(headerRef.current, { autoAlpha: 1, y: 0 });
        gsap.set(stepsRef.current, { autoAlpha: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(headerRef.current, { y: 60, autoAlpha: 0, duration: 0.8 })
          .from(
            lineRef.current,
            {
              scaleY: 0,
              duration: 0.6,
              ease: "power2.out",
              transformOrigin: "top center",
            },
            "-=0.2"
          )
          .from(
            stepsRef.current,
            {
              y: 50,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.7,
              ease: "power3.out",
            },
            "-=0.3"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="process" id="process" ref={sectionRef}>
      <div className="container">
        <div className="process-header" ref={headerRef}>
          <span className="section-label">工作流程</span>
          <h2 className="section-title">我们的方法</h2>
          <p className="section-subtitle">
            系统化的四步流程，确保每个项目从构想到交付都保持高标准。
          </p>
        </div>

        <div className="process-steps">
          <div className="process-line" ref={lineRef} />
          {steps.map((s, i) => (
            <div
              className="process-step"
              key={s.number}
              ref={(el) => (stepsRef.current[i] = el)}
            >
              <div className="step-number">{s.number}</div>
              <div className="step-content">
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

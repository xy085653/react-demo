import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Features.css";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 2L17.09 8.26L24 9.27L19 14.14L20.18 21.02L14 17.77L7.82 21.02L9 14.14L4 9.27L10.91 8.26L14 2Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "品牌策略",
    description:
      "深度挖掘品牌核心基因，构建差异化定位与叙事体系，让品牌在竞争红海中脱颖而出。",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 19C16.7614 19 19 16.7614 19 14C19 11.2386 16.7614 9 14 9C11.2386 9 9 11.2386 9 14C9 16.7614 11.2386 19 14 19Z"
          stroke="currentColor" strokeWidth="1.5"/>
        <path d="M23 14H25M3 14H5M14 3V5M14 23V25M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 23.07L17.66 21.66M6.34 10.34L4.93 8.93"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "数字体验",
    description:
      "以用户为中心，融合前沿交互技术与视觉设计，打造流畅而富有感染力的数字产品。",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "创意技术",
    description:
      "运用 WebGL、3D 渲染与动态视觉技术，打破数字体验的边界，创造前所未有的感官冲击。",
  },
];

export default function Features() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(titleRef.current, { y: 0, autoAlpha: 1 });
        gsap.set(cardsRef.current, { y: 0, autoAlpha: 1, scale: 1 });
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

        tl.from(titleRef.current, { y: 60, autoAlpha: 0, duration: 0.8 }).from(
          cardsRef.current,
          {
            y: 80,
            autoAlpha: 0,
            scale: 0.95,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="features" id="features" ref={sectionRef}>
      <div className="container">
        <div className="features-header" ref={titleRef}>
          <span className="section-label">我们的优势</span>
          <h2 className="section-title">三大核心能力</h2>
          <p className="section-subtitle">
            策略、设计与技术的深度融合，为品牌创造持久的竞争优势。
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div
              className="feature-card"
              key={f.title}
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.description}</p>
              <div className="feature-index">0{i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

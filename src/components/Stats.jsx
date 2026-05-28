import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Stats.css";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 120, suffix: "+", label: "项目完成" },
  { value: 50, suffix: "+", label: "合作品牌" },
  { value: 8, suffix: "年", label: "行业深耕" },
  { value: 15, suffix: "项", label: "国际奖项" },
];

export default function Stats() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const countersRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(itemsRef.current, { autoAlpha: 1, y: 0 });
        countersRef.current.forEach((el, i) => {
          el.textContent = stats[i].value;
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(itemsRef.current, {
          y: 60,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
        }).call(
          () => {
            countersRef.current.forEach((el, i) => {
              gsap.to(el, {
                textContent: stats[i].value,
                duration: 2,
                ease: "power2.out",
                snap: { textContent: 1 },
              });
            });
          },
          null,
          "-=0.4"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div
              className="stat-item"
              key={s.label}
              ref={(el) => (itemsRef.current[i] = el)}
            >
              <div className="stat-number">
                <span ref={(el) => (countersRef.current[i] = el)}>0</span>
                <span className="stat-suffix">{s.suffix}</span>
              </div>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

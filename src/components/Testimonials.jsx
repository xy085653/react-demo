import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Testimonials.css";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Nexus 团队为我们打造了全新的数字品牌体系，从策略到落地都展现了极高的专业水准。用户活跃度提升了 200%。",
    author: "陈明远",
    role: "CEO, 星瀚科技",
    initial: "陈",
  },
  {
    quote: "他们对于创意技术的运用令人印象深刻。WebGL 交互体验让我们的产品发布会成为了行业热议话题。",
    author: "林雪琳",
    role: "品牌总监, Aurora 集团",
    initial: "林",
  },
  {
    quote: "与 Nexus 合作是我们做过最好的品牌投资之一。他们不仅懂设计，更懂商业。强烈推荐。",
    author: "王浩然",
    role: "创始人, 云帆资本",
    initial: "王",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(headerRef.current, { autoAlpha: 1, y: 0 });
        gsap.set(cardsRef.current, { autoAlpha: 1, y: 0 });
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

        tl.from(headerRef.current, { y: 60, autoAlpha: 0, duration: 0.8 }).from(
          cardsRef.current,
          {
            y: 80,
            autoAlpha: 0,
            scale: 0.95,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials-header" ref={headerRef}>
          <span className="section-label">客户声音</span>
          <h2 className="section-title">信赖我们的品牌</h2>
          <p className="section-subtitle">
            来自合作伙伴的真实评价，是我们前行最大的动力。
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              className="testimonial-card"
              key={t.author}
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <div className="testimonial-quote-mark">"</div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initial}</div>
                <div className="testimonial-info">
                  <span className="testimonial-name">{t.author}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

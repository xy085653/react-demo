import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import "./Clients.css";

const brands = [
  "星瀚科技",
  "Aurora",
  "云帆资本",
  "晨曦集团",
  "蔚蓝科技",
  "天穹文化",
  "极光互动",
  "远洋控股",
];

export default function Clients() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;

        const totalWidth = track.scrollWidth / 2;
        gsap.to(track, {
          x: -totalWidth,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="clients" ref={sectionRef}>
      <div className="container">
        <span className="section-label">合作伙伴</span>
        <p className="clients-subtitle">
          来自不同领域的领先品牌，选择与我们共同成长
        </p>
      </div>

      <div className="clients-marquee">
        <div className="clients-track" ref={trackRef}>
          {[...brands, ...brands].map((name, i) => (
            <span className="client-name" key={`${name}-${i}`}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import "./Navbar.css";

const navLinks = [
  { label: "愿景", href: "#features" },
  { label: "流程", href: "#process" },
  { label: "作品", href: "#showcase" },
  { label: "评价", href: "#testimonials" },
  { label: "联系", href: "#cta" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const linksRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(navRef.current, { y: -40, autoAlpha: 0, duration: 0.8 }).from(
        linksRef.current,
        { y: -20, autoAlpha: 0, stagger: 0.08, duration: 0.5 },
        "-=0.4"
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-inner container">
        <a href="#" className="navbar-logo">
          <span className="logo-mark">◆</span>
          <span className="logo-text">Nexus</span>
        </a>
        <div className="navbar-links">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              ref={(el) => (linksRef.current[i] = el)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

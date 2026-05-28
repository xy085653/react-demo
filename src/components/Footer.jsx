import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <span className="logo-mark">◆</span>
              <span className="logo-text">Nexus</span>
            </a>
            <p className="footer-desc">
              创意数字化先锋，赋能下一代品牌。
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4 className="footer-col-title">导航</h4>
              <a href="#features">愿景</a>
              <a href="#showcase">作品</a>
              <a href="#cta">联系</a>
            </div>
            <div className="footer-col">
              <h4 className="footer-col-title">社交</h4>
              <a href="#">微博</a>
              <a href="#">微信公众号</a>
              <a href="#">Bilibili</a>
            </div>
            <div className="footer-col">
              <h4 className="footer-col-title">联系</h4>
              <a href="mailto:hello@nexus.demo">hello@nexus.demo</a>
              <a href="#">上海市徐汇区</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} Nexus. All rights reserved.
          </span>
          <div className="footer-legal">
            <a href="#">隐私政策</a>
            <a href="#">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function CTA() {
  return (
    <div className="section section-cta" style={{ borderBottom: "1px solid rgba(255,33,33,0.05)" }}>
      <div className="cta-container">
        <div className="cta-bg" />
        <div className="cta-overlay" />
        <div className="cta-content">
          <p className="cta-title">
            <span>Have </span>
            something worth
            <span> shaping?</span>
          </p>
          <div className="cta-wordmark">
            <svg width="474" height="48" viewBox="0 0 474 48" fill="none">
              <use href="#wordmark" />
            </svg>
          </div>
          <a
            href="https://cal.com/wayformstudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: "18.67px", padding: "10px 24px" }}
          >
            Book a Call
          </a>
        </div>
      </div>
    </div>
  );
}

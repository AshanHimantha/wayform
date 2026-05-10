export default function Hero() {
  return (
    <div id="hero" className="section section-hero">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "60px", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", maxWidth: "900px" }}>
          <h1 className="hero-title">
            Design that finds its{" "}
            <span className="hero-title-em">Way.</span>
          </h1>
          <p className="hero-subtitle">
            A design collective driven by strategic intent. Wayform Studio crafts UI/UX and visual systems that feel inevitable
          </p>
        </div>
        <div className="hero-buttons">
          <a href="#projects" className="btn-outline">
            View Work
          </a>
          <a
            href="https://cal.com/wayformstudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Call
          </a>
        </div>
      </div>
      <div className="hero-27on2c">
        <div className="hero-studio-desc">
          We design interfaces, brands, and experiences that looks and feel inevitable.
        </div>
        <div className="hero-rotating-card">
          <div className="hero-rotating-card-img">
            <img
              src="https://framerusercontent.com/images/n0ELxOj9bAt4axb3ghIt06oOs4.png?width=8000&height=8000"
              alt=""
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  {
    text: "Great professional quality as always.",
    author: "Fabian Semal",
    location: "Belgium",
    avatar: "https://framerusercontent.com/images/YhUslrbT1D16tUC2VnL54IHS94w.png?width=280&height=280",
  },
  {
    text: "Great professional quality as always.",
    author: "Fabian Semal",
    location: "Belgium",
    avatar: "https://framerusercontent.com/images/YhUslrbT1D16tUC2VnL54IHS94w.png?width=280&height=280",
  },
  {
    text: "Great professional quality as always.",
    author: "Fabian Semal",
    location: "Belgium",
    avatar: "https://framerusercontent.com/images/YhUslrbT1D16tUC2VnL54IHS94w.png?width=280&height=280",
  },
  {
    text: "Great professional quality as always.",
    author: "Fabian Semal",
    location: "Belgium",
    avatar: "https://framerusercontent.com/images/YhUslrbT1D16tUC2VnL54IHS94w.png?width=280&height=280",
  },
];

export default function Testimonials() {
  return (
    <div id="testimonial" className="section section-testimonials">
      <div className="testimonial-grid">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <div className="testimonial-card-inner">
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div className="testimonial-avatar">
                  <img src={t.avatar} alt={t.author} />
                </div>
                <div className="testimonial-quote-icon">
                  <svg width="41" height="32" viewBox="0 0 41 32" fill="none">
                    <use href="#quote-mark" />
                  </svg>
                </div>
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div>
                <p className="testimonial-author">{t.author}</p>
                <p className="testimonial-location">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

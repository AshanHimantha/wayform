const projects = [
  {
    src: "https://framerusercontent.com/images/2DBNQuuICz3sMtU31aZkCcdmE.webp?width=2760&height=1520",
    full: true,
  },
  {
    src: "https://framerusercontent.com/images/dn3wK6BuTTxnP5HQE9shQL2Bqs.webp",
    full: false,
  },
  {
    src: "https://framerusercontent.com/images/WWzTyXj4G1Bp77BDS4Vq5WFqNg.webp",
    full: false,
  },
  {
    src: "https://framerusercontent.com/images/Hm0OFy3RznRnl2iB6P3rdqEO0.webp",
    full: false,
  },
  {
    src: "https://framerusercontent.com/images/nxWNq5VNiVI7UEHtrNgQYQZb2U.webp",
    full: true,
  },
];

export default function Work() {
  return (
    <div id="projects" className="section section-projects">
      <div style={{ textAlign: "center" }}>
        <h2 className="section-title">A few things we&apos;ve shaped.</h2>
        <h2 className="section-title" style={{ color: "#989898" }}>
          More finding their way.
        </h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <div
            key={i}
            className={`project-card ${project.full ? "project-card-full" : ""}`}
          >
            <img src={project.src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

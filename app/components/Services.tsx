"use client";

import { useState } from "react";

const services = [
  { title: "UI/UX", number: "//01" },
  { title: "Product & App Design", number: "//02" },
  { title: "Web Development", number: "//03" },
  { title: "Visual Identity", number: "//04" },
  { title: "Design Systems", number: "//05" },
  { title: "Artwork Design", number: "//06" },
  { title: "Social Posts", number: "//07" },
  { title: "Mobile Development", number: "//08" },
  { title: "Instagram Reels", number: "//09" },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div id="what-we-do" className="section section-services">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="section-title">What we Shape</h2>
        <p className="section-desc">
          Interfaces that feel obvious after you use them. Brands that don&apos;t need explaining. Systems that scale without losing character.
        </p>
      </div>
      <div className="services-list">
        {services.map((service, i) => {
          let w = "100%";
          if (hovered !== null) {
            if (i === hovered) w = "60%";
            else if (i === hovered - 1 || i === hovered + 1) w = "80%";
          }
          return (
            <div
              key={service.number}
              className="service-item"
              style={{ width: w }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="service-title">{service.title}</span>
              <span className="service-number">{service.number}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

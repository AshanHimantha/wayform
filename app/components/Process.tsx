const steps = [
  {
    number: "//01",
    label: "Understand before assuming",
    desc: "We dig deep, research your market, users and competitors",
    step: "Step 01",
  },
  {
    number: "//02",
    label: "Iterate until it feels inevitable",
    desc: "Multiple rounds of refinement until every pixel has a purpose",
    step: "Step 02",
  },
  {
    number: "//03",
    label: "Deliver with clarity and precision",
    desc: "Production-ready files, clear handoff, and ongoing support",
    step: "Step 03",
  },
];

export default function Process() {
  return (
    <div id="step-by-step" className="section section-process">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="section-title">Step by Step</h2>
        <p className="section-desc">
          Our process is simple, Not easy. We do the hard thinking so that the final experience feels effortless.
        </p>
      </div>
      <div className="steps-container">
        {steps.map((step) => (
          <div key={step.number} className="step-card">
            <div>
              <p className="step-label">{step.label}</p>
              <p className="step-desc">{step.desc}</p>
            </div>
            <div className="step-meta">
              <span className="step-number">{step.number}</span>
              <span className="step-name">{step.step}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

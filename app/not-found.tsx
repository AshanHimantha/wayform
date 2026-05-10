export default function NotFound() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: "#fffefb",
      fontFamily: "'PP Neue Montreal Book', Arial, sans-serif",
      gap: "20px",
    }}>
      <h1 style={{
        fontFamily: "'PP Neue Montreal Medium', Arial, sans-serif",
        fontSize: "72px",
        fontWeight: 500,
        letterSpacing: "-0.04em",
        color: "#111",
      }}>404</h1>
      <p style={{ fontSize: "18px", color: "#858585" }}>Page not found</p>
    </div>
  );
}

function CTABanner() {
  return (
    <section
      style={{
        background: "#2563eb",
        color: "white",
        textAlign: "center",
        padding: "50px",
      }}
    >
      <h2>Start Learning Today!</h2>

      <button
        style={{
          padding: "10px 20px",
          background: "white",
          color: "#2563eb",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Join Now
      </button>
    </section>
  );
}

export default CTABanner;
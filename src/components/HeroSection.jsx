function HeroSection() {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "80px 20px",
        background: "#f4f4f4",
      }}
    >
      <h1>Welcome to SkillPath</h1>

      <p>
        Learn new skills with expert-designed courses and build your career.
      </p>

      <button
        style={{
          padding: "12px 25px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </section>
  );
}

export default HeroSection;
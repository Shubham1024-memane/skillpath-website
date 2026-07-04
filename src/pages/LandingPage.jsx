function LandingPage() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Welcome to SkillPath</h1>

      <p>
        Learn new skills with expert-designed courses and build your career.
      </p>

      <button
        style={{
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          fontSize: "18px",
          cursor: "pointer"
        }}
      >
        Get Started
      </button>
    </div>
  );
}

export default LandingPage;
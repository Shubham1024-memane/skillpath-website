function FeatureCard({ title, description }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        margin: "15px",
        borderRadius: "10px",
        width: "250px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;
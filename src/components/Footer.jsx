import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "#222",
        color: "white",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <p>© 2026 SkillPath. All Rights Reserved.</p>

      <div>
        <Link to="/" style={{ color: "white", margin: "10px" }}>
          Home
        </Link>

        <Link to="/about" style={{ color: "white", margin: "10px" }}>
          About
        </Link>

        <Link to="/contact" style={{ color: "white", margin: "10px" }}>
          Contact
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
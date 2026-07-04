import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={{ textAlign: "center", padding: "80px" }}>
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link to="/">Go Back Home</Link>
    </div>
  );
}

export default NotFoundPage;
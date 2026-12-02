import { Link } from "react-router";

export default function PageNotFound() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Page Not Found</h1>

      <Link to="/">Go to Home Page</Link>

      <img
        style={{ 
          width: "60%",
          display: "block",
          margin: "20px auto"
        }}
        src="https://img.magnific.com/free-vector/hand-drawn-404-error_23-2147746234.jpg?semt=ais_hybrid&w=740&q=80"
        alt="404 Page Not Found"
      />
    </div>
  );
}
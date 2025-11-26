import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#f8f9fa" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      <Link to="/fruits" style={{ marginRight: "10px" }}>Fruits</Link>
      <Link to="/add-fruit">Add Fruit</Link>
    </nav>
  );
}

export default Navbar;

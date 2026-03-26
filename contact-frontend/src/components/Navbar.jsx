import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {

  return (
    <nav className="navbar">

      <h2>Contact Manager</h2>

      <div className="nav-links">

        <Link to="/">Contacts</Link>
        <Link to="/add">Add</Link>

        {/* 🌙 Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            marginLeft: "10px",
            padding: "5px 10px",
            cursor: "pointer"
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
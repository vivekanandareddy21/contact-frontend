import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  // ✅ Handle input
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Handle register
  const handleRegister = async () => {

    // 🔥 VALIDATION
    if (!data.name || !data.email || !data.password) {
      alert("All fields required");
      return;
    }

    try {
      await registerUser(data);

      alert("Registered successfully");
      navigate("/login");

    } catch (err) {

      // 🔥 SAFE ERROR HANDLING
      console.error("REGISTER ERROR:", err);

      if (err?.response?.data) {
        alert(err.response.data);
      } else {
        alert("Registration failed");
      }
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>Register</h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={handleRegister}>
          Register
        </button>

        <p className="link" onClick={() => navigate("/login")}>
          Already have account? Login
        </p>

      </div>

    </div>
  );
}

export default Register;
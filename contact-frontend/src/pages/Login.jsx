import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {

  const [data, setData] = useState({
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

  // ✅ Handle login
  const handleLogin = async () => {

    try {
      const res = await loginUser(data);

      // ✅ Save logged user
      localStorage.setItem("userEmail", res.data.email);

      navigate("/");

    } catch (err) {

      // 🔥 SAFE ERROR HANDLING (NO CRASH)
      console.error("LOGIN ERROR:", err);

      if (err?.response?.data) {
        alert(err.response.data);
      } else {
        alert("Login failed");
      }
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>Login</h2>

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

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="link" onClick={() => navigate("/register")}>
          New user? Sign up
        </p>

      </div>

    </div>
  );
}

export default Login;
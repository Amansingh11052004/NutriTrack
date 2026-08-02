import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { login } from "../services/api";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      const response = await login({
        email,
        password,
      });

      if (response.message === "Login successful") {
        localStorage.setItem("userId", response.userId);
        localStorage.setItem("userName", response.name);
        localStorage.setItem("isLoggedIn", "true");

        toast.success(`Welcome ${response.name}!`);

        navigate("/dashboard");
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Invalid email or password.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
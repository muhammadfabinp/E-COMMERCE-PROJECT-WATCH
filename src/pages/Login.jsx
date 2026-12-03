
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";
import { getUsers } from "../services/userService";
import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

const loginMutation = useMutation({
    mutationFn: async () => {
      const users = await getUsers();

 const existingUser = users.find(
        (user) =>
          user.email === email &&
          user.password === password
      );

      if (!existingUser) {
        throw new Error("Invalid email or password!");
      }

      return existingUser;
    },

    onSuccess: (user) => {
     dispatch(
        login({
          id: user.id,
          name: user.name,
          email: user.email,
        })
      );

      navigate("/");
    },

    onError: (error) => {
      setMessage(error.message || "Login failed!");
    },
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");
    loginMutation.mutate();
  };

 return (
  <div className="login-page">
    <div className="login-container">

<p className="login-label">WELCOME TO KAIROS</p>

    <h1>Welcome Back</h1>

    <p className="login-description">
    Continue your KAIROS experience.
      </p>
<form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

 <button
type="submit"
disabled={loginMutation.isPending}
        >
{loginMutation.isPending ? "Logging in..." : "Login"}
</button>
</form>

      {message && (
        <p className="login-error">{message}</p>
      )}

      <p className="login-register">
        Don't have an account? <Link to="/register">Register</Link>
      </p>

    </div>
  </div>
);;
}

export default Login;

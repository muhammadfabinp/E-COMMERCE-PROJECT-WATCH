
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { getUsers, registerUser } from "../services/userService";
import "../styles/Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate=useNavigate()
const registerMutation = useMutation({
    mutationFn: async (userData) => {
      const users = await getUsers();

const existingUser = users.find(
 (user) => user.email === userData.email
      );
 if (existingUser) {
        throw new Error("Email already registered!");
     }

     return registerUser(userData);
    },
 onSuccess: () => {
      setMessage("Registration successful! Please login.");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      navigate("/login")
    },

 onError: (error) => {
      setMessage(error.message || "Registration failed!");
    },
  });

const handleRegister = (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    registerMutation.mutate({
      name,
      email,
      password,
      phone: "",
      addresses: []
    });
  };

return (
  <div className="register-page">
    <div className="register-container">

      <p className="register-label">JOIN KAIROS</p>

      <h1>Create Account</h1>

<p className="register-description">
Begin your KAIROS experience.
</p>

<form onSubmit={handleRegister}>
<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e) => setName(e.target.value)}
required
        />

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

<input
type="password"
placeholder="Confirm Password"
value={confirmPassword}
onChange={(e) => setConfirmPassword(e.target.value)}
required
        />

 <button
   type="submit"
   disabled={registerMutation.isPending}
 >
{registerMutation.isPending
   ? "Registering..."
   : "Create Account"}
 </button>
   </form>

 {message && (
        <p className="register-message">{message}</p>
      )}

      <p className="register-login">
        Already have an account? <Link to="/login">Login</Link>
      </p>

    </div>
  </div>
);
}

export default Register;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost/interntrack-backend/login.php", {
        email,
        password
      });

      if (res.data.success) {
        alert("Login Successful");
        navigate("/dashboard");
      } else {
        alert(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost/interntrack-backend/google-login.php";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-center">Login</h2>

        <input
          className="border p-3 rounded-lg w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-3 rounded-lg w-full"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"
        >
          Login
        </button>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold"
        >
          Sign in with Google
        </button>

        <p className="text-center text-sm">
          Don't have an account?
          <span
            className="text-green-600 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            {" "}Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

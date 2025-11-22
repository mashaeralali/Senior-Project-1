import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("https://interntrack-server-sptb.onrender.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include"
      });

      const data = await res.json();
      console.log("Response Data:", data);

      if (data.success) {
        alert("Login successful ✔");
        navigate("/dashboard");
      } else {
        alert(data.message || "Invalid Credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Server unreachable. Try again later.");
    }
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
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold opacity-50 cursor-not-allowed"
          disabled
        >
          Sign in with Google (Coming Soon)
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

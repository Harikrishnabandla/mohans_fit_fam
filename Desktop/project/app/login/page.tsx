"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect with your API (/api/auth/login)
    console.log("Email:", email, "Password:", password);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571019613914-85f342c50e1b')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="p-4 shadow-lg rounded"
        style={{
          maxWidth: "400px",
          width: "100%",
          background: "rgba(255, 255, 255, 0.9)",
          borderRadius: "15px",
        }}
      >
        <h3 className="text-center fw-bold mb-3">💪 Mohan's Fit Fam</h3>
        <p className="text-center fst-italic text-muted mb-4">
          "Every journey starts with a single step"
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="form-control rounded-3"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control rounded-3"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-bold"
              style={{
                background: "#28a745",
                color: "white",
                borderRadius: "8px",
              }}
            >
              Login
            </button>
          </div>
        </form>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <a href="/register" className="fw-bold text-success">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

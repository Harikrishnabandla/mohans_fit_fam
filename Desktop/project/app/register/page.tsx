"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // TODO: Connect with your API (/api/auth/register)
    console.log("Register Data:", formData);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1594737625785-c8685f0b3c4e')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="p-4 shadow-lg rounded"
        style={{
          maxWidth: "450px",
          width: "100%",
          background: "rgba(255, 255, 255, 0.92)",
          borderRadius: "15px",
        }}
      >
        <h3 className="text-center fw-bold mb-3">🚀 Join Mohan's Fit Fam</h3>
        <p className="text-center fst-italic text-muted mb-4">
          "Strong starts here — sign up today"
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control rounded-3"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control rounded-3"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control rounded-3"
              placeholder="Enter password"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="confirmPassword"
              className="form-label fw-semibold"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="form-control rounded-3"
              placeholder="Re-enter password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-bold"
              style={{
                background: "#007bff",
                color: "white",
                borderRadius: "8px",
              }}
            >
              Register
            </button>
          </div>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <a href="/login" className="fw-bold text-primary">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

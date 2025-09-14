"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="text-white text-center d-flex align-items-center"
        style={{
          height: "90vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1593079831268-3381b0db4a77')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div
          className="overlay"
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
          }}
        ></div>
        <div className="container position-relative">
          <h1 className="display-3 fw-bold">
            Welcome to Mohan&apos;s Fit Fam 💪
          </h1>
          <p className="lead mt-3">
            Your journey to strength, health, and fitness starts here.
          </p>
          <div className="mt-4">
            <Link href="/sessions" className="btn btn-primary btn-lg me-3">
              Book a Session
            </Link>
            <Link href="/about" className="btn btn-outline-light btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Why Choose Us?</h2>
          <div className="row">
            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4 className="fw-bold">🔥 Personal Training</h4>
                <p>
                  Get customized training plans tailored for your body and
                  fitness goals.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4 className="fw-bold">🥗 Nutrition Guidance</h4>
                <p>
                  Receive expert tips on diet and healthy eating for better
                  results.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4 className="fw-bold">💪 All Age Groups</h4>
                <p>
                  Fitness programs designed for kids, youth, adults, and seniors
                  alike.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 text-white text-center" style={{ background: "#007bff" }}>
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Transform Your Life?</h2>
          <p className="lead">
            Join Mohan&apos;s Fit Fam today and start your fitness journey with
            us.
          </p>
          <Link href="/register" className="btn btn-light btn-lg fw-bold mt-3">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}


"use client";

import { useState } from "react";
import Link from "next/link";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    try {
      setLoading(true);

      // TODO: Connect your signup API here.
      // Example:
      // await fetch("/api/auth/signup", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     name: form.name,
      //     email: form.email,
      //     password: form.password,
      //   }),
      // });

      console.log("Signup data:", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      alert("Form validated successfully!");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pm-auth-page">
      <div className="pm-auth-container">

        {/* Left section */}
        <section className="pm-auth-info">
          <Link href="/" className="pm-logo">
            <span className="pm-logo-icon">P</span>
            PulseMonitor
          </Link>

          <div className="pm-info-content">
            <span className="pm-eyebrow">MONITOR WITH CONFIDENCE</span>

            <h1>
              Know when your
              <br />
              websites are
              <br />
              <span>up and running.</span>
            </h1>

            <p>
              Monitor your websites and APIs in real time.
              Get instant alerts and keep your services running
              smoothly.
            </p>

            <div className="pm-feature-list">
              <div className="pm-feature">
                <span className="pm-feature-check">✓</span>
                Real-time uptime monitoring
              </div>

              <div className="pm-feature">
                <span className="pm-feature-check">✓</span>
                Instant downtime alerts
              </div>

              <div className="pm-feature">
                <span className="pm-feature-check">✓</span>
                Detailed performance reports
              </div>
            </div>
          </div>

          <div className="pm-info-footer">
            © 2026 PulseMonitor. All rights reserved.
          </div>
        </section>

        {/* Right section */}
        <section className="pm-auth-form-section">
          <div className="pm-form-container">
            <div className="pm-form-heading">
              <span className="pm-mobile-logo">PulseMonitor</span>

              <h2>Create your account</h2>
              <p>
                Start monitoring your websites in minutes.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="pm-form">

              <Input
                label="Full name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />

              <Input
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />

              <Input
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
                rightElement={
                  <button
                    type="button"
                    className="pm-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                }
              />

              <Input
                label="Confirm password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
                rightElement={
                  <button
                    type="button"
                    className="pm-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                }
              />

              <label className="pm-terms">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="/privacy">Privacy Policy</Link>.
                </span>
              </label>

              {error && (
                <div className="pm-alert-error">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                fullWidth
                loading={loading}
              >
                Create Account
              </Button>

              <div className="pm-divider">
                <span>OR CONTINUE WITH</span>
              </div>

              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => alert("Google authentication coming soon")}
              >
                <span>G</span>
                Continue with Google
              </Button>

            </form>

            <p className="pm-login-text">
              Already have an account?{" "}
              <Link href="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

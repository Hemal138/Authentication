import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hook/useAuth";
import "../style/register.scss";

const Login = () => {
  const navigate = useNavigate();
  const { login, error, loading } = useAuth();

  const [emailOrusername, setEmailOrusername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await login({ emailOrusername, password });

    if (res?.success) {
      navigate("/profile");
    }
  }

  return (
    <div className="rg-page">

      {/* background */}
      <div className="rg-bg">
        <div className="rg-orb rg-orb--purple" />
        <div className="rg-orb rg-orb--pink" />
        <div className="rg-orb rg-orb--teal" />
        <div className="rg-grid" />
      </div>

      <div className="rg-card">

        {/* header */}
        <div className="rg-header">
          <div className="rg-header__badge">
            <span>●</span>
            Login
          </div>

          <h2 className="rg-header__heading">
            Welcome <span className="rg-header__gradient">back</span>
          </h2>

          <p className="rg-header__sub">
            We missed you — log in to continue.
          </p>
        </div>

        {/* status */}
        {loading && (
          <div className="rg-status rg-status--loading">
            <div className="rg-spinner" />
            Logging in...
          </div>
        )}

        {error && (
          <div className="rg-status rg-status--error">
            ⚠ {error.message || "Invalid credentials"}
          </div>
        )}

        {/* form */}
        {!loading && (
          <form className="rg-form" onSubmit={handleSubmit}>

            <div className="rg-field">
              <label>Email / Username</label>
              <div className="rg-input-wrap">
                <div className="rg-input-icon">📧</div>
                <input
                  type="text"
                  placeholder="you@example.com or username"
                  onChange={(e) => setEmailOrusername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="rg-field">
              <label>Password</label>
              <div className="rg-input-wrap">
                <div className="rg-input-icon">🔒</div>
                <input
                  type="password"
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button className="rg-btn rg-btn--primary" type="submit" disabled={loading}>
              Sign in
              <span className="rg-btn__arrow">→</span>
            </button>

          </form>
        )}

        {/* footer */}
        <p className="rg-footer">
          Don’t have an account?
          <a href="/register">Create one</a>
        </p>

      </div>
    </div>
  );
};

export default Login;
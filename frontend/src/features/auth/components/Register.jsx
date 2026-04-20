import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hook/useAuth'
import '../style/register.scss'

// ── Icons ──────────────────────────────────────────────────
const StackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <polyline points="2,4 12,13 22,4" />
  </svg>
)

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 018 0v4" />
  </svg>
)

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
)

// ── Component ──────────────────────────────────────────────
const Register = () => {
  const navigate = useNavigate()
  const { register, error, loading } = useAuth()

  const [username, setUsername] = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    register({ username, email, password })
    navigate('/profile')
  }

  return (
    <div className="rg-page">

      {/* ── ambient background ── */}
      <div className="rg-bg">
        <div className="rg-orb rg-orb--purple" />
        <div className="rg-orb rg-orb--pink"   />
        <div className="rg-orb rg-orb--teal"   />
        <div className="rg-grid"               />
      </div>

      {/* ── card ── */}
      <div className="rg-card">

        {/* brand */}
        <div className="rg-brand">
          <div className="rg-brand__mark"><StackIcon /></div>
          <div className="rg-brand__text">
            <span className="rg-brand__name">AuthKit</span>
            <span className="rg-brand__tag">v2.0</span>
          </div>
        </div>

        {/* header */}
        <div className="rg-header">
          <div className="rg-header__badge">
            <ShieldIcon />
            <span>Create your account</span>
          </div>
          <h1 className="rg-header__heading">
            Join the <span className="rg-header__gradient">platform.</span>
          </h1>
          <p className="rg-header__sub">
            Begin your journey — it only takes a moment.
          </p>
        </div>

        {/* status messages */}
        {loading && (
          <div className="rg-status rg-status--loading">
            <span className="rg-spinner" />
            Authenticating…
          </div>
        )}

        {error && (
          <div className="rg-status rg-status--error">
            ⚠ {error.message || 'Something went wrong'}
          </div>
        )}

        {/* form */}
        {!loading && (
          <form className="rg-form" onSubmit={handleSubmit}>

            <div className="rg-field">
              <label htmlFor="username">Username</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon"><UserIcon /></span>
                <input
                  id="username"
                  type="text"
                  placeholder="e.g. john_doe"
                  autoComplete="username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="rg-field">
              <label htmlFor="email">Email address</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon"><MailIcon /></span>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="rg-field">
              <label htmlFor="password">Password</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon"><LockIcon /></span>
                <input
                  id="password"
                  type="password"
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* divider */}
            <div className="rg-divider"><span>create account</span></div>

            <button className="rg-btn rg-btn--primary" type="submit" disabled={loading}>
              <span>Create account</span>
              <span className="rg-btn__arrow">→</span>
            </button>

          </form>
        )}

        {/* footer */}
        <p className="rg-footer">
          Already have an account?&nbsp;
          <a href="/login">Sign in</a>
        </p>

      </div>
    </div>
  )
}

export default Register
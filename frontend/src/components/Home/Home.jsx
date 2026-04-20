import React from 'react'
import './home.scss'
import { useNavigate } from 'react-router-dom'

// ── Icons ──────────────────────────────────────────────
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
)

const StackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 8 6.5 11.5 13 5" />
  </svg>
)

// ── Data ───────────────────────────────────────────────
const FEATURES = [
  'JWT-based auth with refresh tokens',
  'Token blacklist via Redis on logout',
  'Redis caching to reduce DB load',
  'Protected routes with middleware',
]

const STACK_BADGES = [
  { label: 'React',   color: 'blue'   },
  { label: 'Node.js', color: 'green'  },
  { label: 'Express', color: 'gray'   },
  { label: 'MongoDB', color: 'green'  },
  { label: 'JWT',     color: 'purple' },
  { label: 'Redis',   color: 'red'    },
]

// ── Component ──────────────────────────────────────────
const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="page">

      {/* background */}
      <div className="bg-layer">
        <div className="orb orb--purple" />
        <div className="orb orb--pink"   />
        <div className="orb orb--teal"   />
        <div className="grid"            />
      </div>

      {/* card — fills viewport height */}
      <main className="card">

        {/* top: brand */}
        <header className="brand">
          <div className="brand__mark"><StackIcon /></div>
          <div className="brand__text">
            <span className="brand__name">AuthKit</span>
            <span className="brand__tag">v2.0</span>
          </div>
        </header>

        {/* middle: hero + panels — grows to fill space */}
        <div className="card__body">

          <section className="hero">
            <div className="hero__badge">
              <ShieldIcon />
              <span>Production-ready Auth System</span>
            </div>
            <h1 className="hero__heading">
              Secure. Fast.<br />
              <span className="hero__gradient">Scalable.</span>
            </h1>
            <p className="hero__sub">
              Full-stack auth with JWT, Redis caching and token blacklisting.
            </p>
          </section>

          <section className="panels">

            <div className="panel panel--features">
              <div className="panel__header">
                <span className="panel__icon panel__icon--purple">✦</span>
                <h3 className="panel__title">What's inside</h3>
              </div>
              <ul className="feature-list">
                {FEATURES.map((f, i) => (
                  <li key={i} className="feature-list__item">
                    <span className="feature-list__check"><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel panel--stack">
              <div className="panel__header">
                <span className="panel__icon panel__icon--teal">⬡</span>
                <h3 className="panel__title">Tech stack</h3>
              </div>
              <div className="badge-grid">
                {STACK_BADGES.map((b) => (
                  <span key={b.label} className={`tech-badge tech-badge--${b.color}`}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>

          </section>
        </div>

        {/* bottom: actions + footer — always at bottom */}
        <footer className="card__footer">
          <div className="divider"><span>get started</span></div>

          <div className="actions">
            <button className="btn btn--primary" onClick={() => navigate('/login')}>
              <span>Login</span>
              <span className="btn__arrow">→</span>
            </button>
            <button className="btn btn--ghost" onClick={() => navigate('/register')}>
              Create an account
            </button>
            
          </div>

          {/* <p className="card-foot-note">
            Forgot your password? <a href="#">Reset here</a>
          </p> */}
        </footer>

      </main>
    </div>
  )
}

export default Home
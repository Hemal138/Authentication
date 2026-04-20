import React, { useEffect } from 'react'
import { useNavigate } from "react-router";
import { useAuth } from '../hook/useAuth'
import '../style/profile.scss'

const Profile = () => {
  const navigate = useNavigate();
  const { getme, logout, user, loading } = useAuth()

  useEffect(() => {
    getme()
  }, [])

  const username = user?.data?.user?.username || "User"
  const email = user?.data?.user?.email || "example@mail.com"

  const firstLetter = username.charAt(0).toUpperCase()

  const handleLogout = async () => {
    await logout()
    navigate("/")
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

      <div className="rg-card" style={{ alignItems: "center", justifyContent: "center" }}>

        {/* avatar */}
        <div className="profile-avatar">
          {firstLetter}
        </div>

        {/* username */}
        <h2 className="profile-name">
          {username}
        </h2>

        {/* email */}
        <p className="profile-email">
          {email}
        </p>

        {/* logout */}
        <button className="rg-btn rg-btn--primary" onClick={handleLogout}>
          Logout
          <span className="rg-btn__arrow">→</span>
        </button>

      </div>
    </div>
  )
}

export default Profile
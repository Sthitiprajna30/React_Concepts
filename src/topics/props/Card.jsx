import React from 'react'
// import './App.css'

const Card = ({ user }) => {
  return (
    <div className="profile-card">

      <div className="card-banner"></div>
      
      <div className="card-content">
        
        <div className="avatar-container">
          <img src={user.img} alt={user.username} className="card-avatar" />
        </div>

        <div className="user-info-row">
          <h3 className="card-name">{user.username}</h3>
          <span className="verified-badge">✅</span>
        </div>
        
        <p className="card-handle">{user.username.toLowerCase()}@gmail.com</p>

        <div className="action-buttons">
          <button className="follow-btn">+ Follow</button>
          <button className="more-btn">···</button>
        </div>

        <p className="card-bio">
          I am {user.username}. Now i am Java Full Stack student building responsive UIs with React and robust backends with SpringBoot.
        </p>

        
        <div className="card-stats">
          <div className="stat-item">
            <span className="stat-label">Posts</span>
            <span className="stat-count">{user.posts}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Following</span>
            <span className="stat-count">{user.following}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Followers</span>
            <span className="stat-count">{user.followers}</span>
          </div>
        </div>
      </div>
    </div>

  )
}

export default Card
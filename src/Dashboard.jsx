import React from 'react';
import { FaThLarge, FaHotel, FaSearch, FaBell, FaSignOutAlt, FaEnvelope, FaUsers, FaThList, FaBookmark } from 'react-icons/fa';
import './Dashboard.css';

const StatCard = ({ count, label, subtext, icon, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ backgroundColor: color }}>
      {icon}
    </div>
    <div className="stat-content">
      <div className="stat-number">
        <span className="count">{count}</span>
        <span className="label">{label}</span>
      </div>
      <p className="subtext">{subtext}</p>
    </div>
  </div>
);

const Dashboard = (props) => {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-text">RED PRODUCT</span>
        </div>
        
        <div className="sidebar-menu">
          <p className="menu-title">Principal</p>
          
          <div className="menu-item active">
            <span>Dashboard</span>
          </div>
          
          <div 
            className="menu-item" 
            onClick={props.onGoToHotels} 
            style={{ cursor: 'pointer' }} >

            <span>Liste des hôtels</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navigation */}
        <header className="top-nav">
          <h1 className="page-title">Dashboard</h1>
          
          <div className="top-nav-right">
            <div className="search-box">       
            </div>
                       <div className="nav-icons">
              <div className="notification-icon">
              </div>
              
              <div className="user-profile">
                <img src="https://i.pravatar.cc/40" alt="User" />
              </div>
              
              <button className="logout-btn"></button>
            </div>
          </div>
        </header>

        {/* Banner */}
        <section className="banner">
          <h2>Bienvenue sur RED Product</h2>
          <p>Lorem ipsum dolor sit amet consectetur</p>
        </section>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatCard 
            color="#A29BFE" 
            count="125" 
            label="Formulaires" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaEnvelope />} 
          />
          <StatCard 
            color="#00CEC9" 
            count="40" 
            label="Messages" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaUsers />} 
          />
          <StatCard 
            color="#FDCB6E" 
            count="600" 
            label="Utilisateurs" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaUsers />} 
          />
          <StatCard 
            color="#FF7675" 
            count="25" 
            label="E-mails" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaEnvelope />} 
          />
          <StatCard 
            color="#A29BFE" 
            count="40" 
            label="Hôtels" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaHotel />} 
          />
          <StatCard 
            color="#0984E3" 
            count="02" 
            label="Entités" 
            subtext="Je ne sais pas quoi mettre" 
            icon={<FaThList />} 
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
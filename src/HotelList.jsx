import React from 'react';
import { FaSearch, FaBell, FaSignOutAlt, FaPlus, FaThLarge, FaHotel, FaBookmark } from 'react-icons/fa';
import './HotelList.css';

const HotelCard = ({ image, name, location, price }) => (
  <div className="hotel-card">
    <img src={image} alt={name} className="hotel-image" />
    <div className="hotel-info">
      <p className="hotel-location">{location}</p>
      <h3 className="hotel-name">{name}</h3>
      <p className="hotel-price">{price} XOF par nuit</p>
    </div>
  </div>
);

const HotelList = (props) => {
  // Liste des 8 hôtels avec des images réelles
  const hotels = [
    { 
      name: "Hôtel Terrou-Bi", 
      location: "Boulevard Martin Luther King Dakar, 11500", 
      price: "25.000", 
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500" 
    },
    { 
      name: "King Fahd Palace", 
      location: "Rte des Almadies, Dakar", 
      price: "20.000", 
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500" 
    },
    { 
      name: "Radisson Blu Hotel", 
      location: "Rte de la Corniche O, Dakar 16868", 
      price: "22.000", 
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" 
    },
    { 
      name: "Pullman Dakar Teranga", 
      location: "Place de l'Indépendance, 10 Rue Pt -29, Dakar", 
      price: "30.000", 
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500" 
    },
    { 
      name: "Hôtel Lac Rose", 
      location: "Lac Rose, Dakar", 
      price: "25.000", 
      image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=500" 
    },
    { 
      name: "Hôtel Saly", 
      location: "Mbour, Sénégal", 
      price: "20.000", 
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500" 
    },
    { 
      name: "Palm Beach Resort & Spa", 
      location: "B964, Saly 23000", 
      price: "22.000", 
      image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?w=500" 
    },
    { 
      name: "Pullman Dakar Teranga", 
      location: "Place de l'Indépendance, 10 Rue Pt -29, Dakar", 
      price: "30.000", 
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500" 
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-text">RED PRODUCT</span>
        </div>
        
        <div className="sidebar-menu">
          <p className="menu-title">Principal</p>
          
          <div 
            className="menu-item" 
            onClick={props.onGoToDashboard} 
            style={{ cursor: 'pointer' }}
          >
            <span>Dashboard</span>
          </div>

          <div className="menu-item active">
            <FaHotel className="menu-icon" /> 
            <span>Liste des hôtels</span>
          </div>
        </div>

        {/* User Profile at Bottom */}
        <div className="sidebar-footer">
          <div className="user-info">
            <img src="https://i.pravatar.cc/40" alt="User" className="user-avatar" />
            <div className="user-details">
              <p className="user-name">Abdoul aziz Ndour</p>
              <div className="user-status">
                <span className="status-dot"></span>
                <span className="status-text">En ligne</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navigation */}
        <header className="top-nav">
          <h1 className="page-title">Liste des hôtels</h1>
          
          <div className="top-nav-right">
            <div className="search-box">
              <FaSearch className="search-icon" />
              
            </div>
            
            <div className="nav-icons">
              <div className="notification-icon">
             
              </div>
              
              <div className="user-profile">
                <img src="https://i.pravatar.cc/40" alt="User" />
              </div>
              
              <button className="logout-btn">
              </button>
            </div>
          </div>
        </header>

        {/* Hotels Section Header */}
        <div className="hotels-header">
          <div className="hotels-title">
            <h2>Hôtels</h2>
            <span className="hotel-count">8</span>
          </div>
          <button className="add-hotel-btn">
            <FaPlus /> Créer un nouveau hôtel
          </button>
        </div>

        {/* Hotels Grid */}
        <div className="hotels-grid">
          {hotels.map((hotel, index) => (
            <HotelCard key={index} {...hotel} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default HotelList;
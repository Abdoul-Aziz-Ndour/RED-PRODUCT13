import { useState } from 'react';
import { FaBookmark } from 'react-icons/fa';
import Dashboard from './Dashboard';
import HotelList from './HotelList';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login'); 

  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentPage('dashboard');
  };

  // Navigation
  if (currentPage === 'dashboard') {
    return <Dashboard onGoToHotels={() => setCurrentPage('hotels')} />;
  }

  if (currentPage === 'hotels') {
    return <HotelList onGoToDashboard={() => setCurrentPage('dashboard')} />;
  }

  // Page de connexion
  return (
    <div className="login-container">
      <div className="logo-section">
        <span className="logo-icon"><FaBookmark /></span> 
        <span className="logo-text">RED PRODUCT</span>
      </div>

      <div className="login-card">
        <p className="login-subtitle">Connectez-vous en tant que Admin</p>
        
        <form className="login-form" onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="E-mail" 
            className="input-field" 
            required 
          />
          <input 
            type="password" 
            placeholder="Mot de passe" 
            className="input-field" 
            required 
          />
          
          <div className="checkbox-container">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Gardez-moi connecté</label>
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>
        </form>

        <div className="footer-links">
          <a href="#" className="forgot-password">Mot de passe oublié?</a>
          <p className="signup-text">
            Vous n'avez pas de compte? <a href="#" className="signup-link">S'inscrire</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
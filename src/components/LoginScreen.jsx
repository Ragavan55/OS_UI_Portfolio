import { useState } from 'react';
import heroImage from '../assets/image2.jpg';
import './LoginScreen.css';

const LoginScreen = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="login-screen">
      <div className="login-content">
        <div className="user-profile">
          <div className="profile-image">
            <img src={heroImage} alt="Ragavan A" />
          </div>
          <h2 className="user-name">Ragavan A</h2>
        </div>
        
        {!isLoading ? (
          <button className="login-button" onClick={handleLogin}>
            Sign In
          </button>
        ) : (
          <div className="login-loader">
            <div className="loader-spinner"></div>
            <p>Signing in...</p>
          </div>
        )}
      </div>
      
      <div className="login-footer">
        <div className="footer-icons">
          <button className="footer-icon" title="Network">
            <span>📶</span>
          </button>
          <button className="footer-icon" title="Volume">
            <span>🔊</span>
          </button>
          <button className="footer-icon" title="Power">
            <span>⏻</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;

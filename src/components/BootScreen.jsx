import { useEffect, useState } from 'react';
import './BootScreen.css';

const BootScreen = ({ onBootComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onBootComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onBootComplete]);

  return (
    <div className="boot-screen">
      <div className="boot-content">
        <div className="windows-logo">
          <div className="logo-square logo-1"></div>
          <div className="logo-square logo-2"></div>
          <div className="logo-square logo-3"></div>
          <div className="logo-square logo-4"></div>
        </div>
        <div className="boot-loader">
          <div className="loader-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootScreen;

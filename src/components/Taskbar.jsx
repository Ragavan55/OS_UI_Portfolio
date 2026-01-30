import { useState, useEffect } from 'react';
import './Taskbar.css';

const Taskbar = ({ openWindows, minimizedWindows, onTaskbarClick, onStartClick }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getFileIcon = (item) => {
    if (item.type === 'folder') return '📁';
    switch (item.icon) {
      case 'txt':
        return '📄';
      case 'pdf':
        return '📕';
      case 'url':
        return '🔗';
      case 'image':
        return '🖼️';
      default:
        return '📄';
    }
  };

  return (
    <div className="taskbar">
      <button className="start-button" onClick={onStartClick}>
        <div className="taskbar-windows-logo">
          <div className="taskbar-logo-grid">
            <div className="taskbar-logo-square taskbar-logo-square1"></div>
            <div className="taskbar-logo-square taskbar-logo-square2"></div>
            <div className="taskbar-logo-square taskbar-logo-square3"></div>
            <div className="taskbar-logo-square taskbar-logo-square4"></div>
          </div>
        </div>
      </button>

      <div className="taskbar-items">
        {openWindows.map((window) => (
          <button
            key={window.id}
            className={`taskbar-item ${minimizedWindows.includes(window.id) ? 'minimized' : 'active'}`}
            onClick={() => onTaskbarClick(window.id)}
            title={window.name}
          >
            <span className="taskbar-icon">{getFileIcon(window)}</span>
            <span className="taskbar-label">{window.name}</span>
          </button>
        ))}
      </div>

      <div className="system-tray">
        <div className="tray-icon" title="Network">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM1 8a7 7 0 0 1 13.95-.75h-1.55a6 6 0 1 0 0 1.5h1.55A7 7 0 0 1 1 8z"/>
          </svg>
        </div>
        <div className="tray-icon" title="Volume">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M11.536 14.01A8.473 8.473 0 0 0 14.026 8a8.473 8.473 0 0 0-2.49-6.01l-.708.707A7.476 7.476 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303l.708.707z"/>
            <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.483 5.483 0 0 1 11.025 8a5.483 5.483 0 0 1-1.61 3.89l.706.706z"/>
            <path d="M8.707 11.182A4.486 4.486 0 0 0 10.025 8a4.486 4.486 0 0 0-1.318-3.182L8 5.525A3.489 3.489 0 0 1 9.025 8 3.49 3.49 0 0 1 8 10.475l.707.707z"/>
            <path d="M6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06z"/>
          </svg>
        </div>
        <div className="tray-time">
          <div className="time">{formatTime(currentTime)}</div>
          <div className="date">{formatDate(currentTime)}</div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;

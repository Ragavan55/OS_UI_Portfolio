import { useState, useRef, useEffect } from 'react';
import './NotepadModal.css';

const NotepadModal = ({ item, onClose, onMinimize, zIndex, onFocus, style }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [position, setPosition] = useState({ x: 150, y: 100 });
  const [size, setSize] = useState({ width: 700, height: 500 });
  const [isDragging, setIsDragging] = useState(false);
  const modalRef = useRef(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const normalState = useRef({ position, size });

  useEffect(() => {
    // Center modal on open
    const centerX = (window.innerWidth - 700) / 2;
    const centerY = (window.innerHeight - 500) / 2;
    setPosition({ x: Math.max(0, centerX), y: Math.max(0, centerY) });
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest('.notepad-controls')) return;
    
    onFocus();
    setIsDragging(true);
    const rect = modalRef.current.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isMaximized) return;

    const newX = e.clientX - dragOffset.current.x;
    const newY = e.clientY - dragOffset.current.y;

    const maxX = window.innerWidth - size.width;
    const maxY = window.innerHeight - size.height - 40; // Account for taskbar

    setPosition({
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY))
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isMaximized, size]);

  const handleMaximize = () => {
    if (!isMaximized) {
      normalState.current = { position, size };
      setIsMaximized(true);
      setPosition({ x: 0, y: 0 });
      setSize({ width: window.innerWidth, height: window.innerHeight - 40 }); // Account for taskbar
    } else {
      setIsMaximized(false);
      setPosition(normalState.current.position);
      setSize(normalState.current.size);
    }
  };

  const getFileIcon = (iconType) => {
    switch (iconType) {
      case 'txt':
        return '📄';
      case 'pdf':
        return '📕';
      case 'url':
        return '🔗';
      case 'image':
        return '🖼️';
      case 'code':
        return '💻';
      case 'computer':
        return '🖥️';
      case 'folder':
        return '📁';
      default:
        return '📄';
    }
  };

  // Function to render content with clickable links
  const renderContent = (text) => {
    if (!text) return null;
    // Regular expression to match URLs
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="notepad-link"
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div
      ref={modalRef}
      className={`notepad-modal ${isMaximized ? 'maximized' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: zIndex,
        ...(style || {})
      }}
      onClick={onFocus}
    >
      <div className="notepad-titlebar" onMouseDown={handleMouseDown}>
        <div className="notepad-title">
          <span className="notepad-icon">{getFileIcon(item.icon)}</span>
          <span>{item.name} - Notepad</span>
        </div>
        <div className="notepad-controls">
          <button className="notepad-btn minimize-btn" onClick={onMinimize} title="Minimize">
            <span>─</span>
          </button>
          <button className="notepad-btn maximize-btn" onClick={handleMaximize} title={isMaximized ? "Restore Down" : "Maximize"}>
            <span>{isMaximized ? '❐' : '□'}</span>
          </button>
          <button className="notepad-btn close-btn" onClick={onClose} title="Close">
            <span>✕</span>
          </button>
        </div>
      </div>
      <div className="notepad-menubar">
        <div className="notepad-menu-item">File</div>
        <div className="notepad-menu-item">Edit</div>
        <div className="notepad-menu-item">Format</div>
        <div className="notepad-menu-item">View</div>
        <div className="notepad-menu-item">Help</div>
      </div>
      <div className="notepad-content">
        <div className="notepad-textarea">
          {renderContent(item.content)}
        </div>
      </div>
      <div className="notepad-statusbar">
        <div className="statusbar-info">Ln 1, Col 1</div>
        <div className="statusbar-info">UTF-8</div>
      </div>
    </div>
  );
};

export default NotepadModal;

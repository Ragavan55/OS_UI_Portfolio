import { useState, useRef, useEffect } from 'react';
import './PhotoViewer.css';

const PhotoViewer = ({ item, onClose, onMinimize, onSetWallpaper, zIndex, onFocus, style }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 80 });
  const [size, setSize] = useState({ width: 800, height: 600 });
  const [isDragging, setIsDragging] = useState(false);
  const viewerRef = useRef(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const normalState = useRef({ position, size });

  useEffect(() => {
    const centerX = (window.innerWidth - 800) / 2;
    const centerY = (window.innerHeight - 600) / 2;
    setPosition({ x: Math.max(0, centerX), y: Math.max(0, centerY) });
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest('.photo-controls') || e.target.closest('.photo-toolbar')) return;
    
    onFocus();
    setIsDragging(true);
    const rect = viewerRef.current.getBoundingClientRect();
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
    const maxY = window.innerHeight - size.height - 40;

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
      setSize({ width: window.innerWidth, height: window.innerHeight - 40 });
    } else {
      setIsMaximized(false);
      setPosition(normalState.current.position);
      setSize(normalState.current.size);
    }
  };

  const handleSetWallpaper = () => {
    if (onSetWallpaper && item.imageSrc) {
      onSetWallpaper(item.imageSrc);
    }
  };

  return (
    <div
      ref={viewerRef}
      className={`photo-viewer ${isMaximized ? 'maximized' : ''} ${isDragging ? 'dragging' : ''}`}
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
      <div className="photo-titlebar" onMouseDown={handleMouseDown}>
        <div className="photo-title">
          <span className="photo-icon">🖼️</span>
          <span>{item.name} - Photos</span>
        </div>
        <div className="photo-controls">
          <button className="photo-btn minimize-btn" onClick={onMinimize} title="Minimize">
            <span>─</span>
          </button>
          <button className="photo-btn maximize-btn" onClick={handleMaximize} title={isMaximized ? "Restore Down" : "Maximize"}>
            <span>{isMaximized ? '❐' : '□'}</span>
          </button>
          <button className="photo-btn close-btn" onClick={onClose} title="Close">
            <span>✕</span>
          </button>
        </div>
      </div>

      <div className="photo-toolbar">
        <button className="toolbar-btn" onClick={handleSetWallpaper} title="Set as wallpaper">
          <span className="toolbar-icon">🎨</span>
          <span>Set as wallpaper</span>
        </button>
      </div>

      <div className="photo-content">
        {item.imageSrc ? (
          <img src={item.imageSrc} alt={item.name} className="photo-image" />
        ) : (
          <div className="photo-placeholder">
            <span className="placeholder-icon">🖼️</span>
            <p>No image available</p>
          </div>
        )}
      </div>

      <div className="photo-statusbar">
        <div className="statusbar-info">{item.name}</div>
        <div className="statusbar-info">Image Viewer</div>
      </div>
    </div>
  );
};

export default PhotoViewer;

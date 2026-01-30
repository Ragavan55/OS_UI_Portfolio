import { useState, useRef, useEffect } from 'react';
import './Window.css';

const Window = ({ item, onClose, onMinimize, zIndex, onFocus, onItemOpen, style }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [size, setSize] = useState({ width: 600, height: 400 });
  const [isDragging, setIsDragging] = useState(false);
  const windowRef = useRef(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const normalState = useRef({ position, size });

  useEffect(() => {
    // Center window on open
    const centerX = (window.innerWidth - 600) / 2;
    const centerY = (window.innerHeight - 400) / 2;
    setPosition({ x: Math.max(0, centerX), y: Math.max(0, centerY) });
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return;
    
    onFocus();
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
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
    const maxY = window.innerHeight - size.height;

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
      setSize({ width: window.innerWidth, height: window.innerHeight });
    } else {
      setIsMaximized(false);
      setPosition(normalState.current.position);
      setSize(normalState.current.size);
    }
  };

  const renderContent = () => {
    if (item.type === 'folder' && item.children) {
      return (
        <div className="folder-content">
          <div className="folder-grid">
            {item.children.map((child) => (
              <div 
                key={child.id} 
                className="folder-item" 
                onDoubleClick={() => onItemOpen && onItemOpen(child)}
              >
                <div className="folder-item-icon">
                  {child.type === 'folder' ? '📁' : getFileIcon(child.icon)}
                </div>
                <div className="folder-item-name">{child.name}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="file-content">
        <pre>{item.content}</pre>
      </div>
    );
  };

  const handleFileOpen = (child) => {
    if (onItemOpen) {
      onItemOpen(child);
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
      default:
        return '📄';
    }
  };

  return (
    <div
      ref={windowRef}
      className={`window ${isMaximized ? 'maximized' : ''} ${isDragging ? 'dragging' : ''}`}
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
      <div className="window-titlebar" onMouseDown={handleMouseDown}>
        <div className="window-title">
          <span className="window-icon">
            {item.type === 'folder' ? '📁' : getFileIcon(item.icon)}
          </span>
          <span>{item.name}</span>
        </div>
        <div className="window-controls">
          <button className="window-btn minimize-btn" onClick={onMinimize} title="Minimize">
            ─
          </button>
          <button className="window-btn maximize-btn" onClick={handleMaximize} title={isMaximized ? "Restore" : "Maximize"}>
            {isMaximized ? '❐' : '□'}
          </button>
          <button className="window-btn close-btn" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
      </div>
      <div className="window-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default Window;

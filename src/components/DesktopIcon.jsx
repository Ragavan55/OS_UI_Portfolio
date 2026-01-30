import { useState, useRef, useEffect } from 'react';
import './DesktopIcon.css';

const DesktopIcon = ({ item, onOpen, onPositionChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(item.position || { x: 50, y: 50 });
  const dragRef = useRef(null);
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (item.position) {
      setPosition(item.position);
    }
  }, [item.position]);

  const handleMouseDown = (e) => {
    if (e.detail === 2) return; // Ignore double clicks
    
    setIsDragging(true);
    const rect = dragRef.current.getBoundingClientRect();
    offsetRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const newX = e.clientX - offsetRef.current.x;
    const newY = e.clientY - offsetRef.current.y;

    // Keep within viewport bounds
    const maxX = window.innerWidth - 100;
    const maxY = window.innerHeight - 100;

    const boundedX = Math.max(0, Math.min(newX, maxX));
    const boundedY = Math.max(0, Math.min(newY, maxY));

    setPosition({ x: boundedX, y: boundedY });
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      onPositionChange && onPositionChange(item.id, position);
    }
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
  }, [isDragging, position]);

  const getIcon = () => {
    switch (item.type) {
      case 'folder':
        return '📁';
      case 'file':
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
      default:
        return '📄';
    }
  };

  const handleDoubleClick = () => {
    onOpen(item);
  };

  return (
    <div
      ref={dragRef}
      className={`desktop-icon ${isDragging ? 'dragging' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
    >
      <div className="icon-image">
        <span className="icon-emoji">{getIcon()}</span>
      </div>
      <div className="icon-label">{item.name}</div>
    </div>
  );
};

export default DesktopIcon;

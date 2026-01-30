import { useState } from 'react';
import DesktopIcon from './DesktopIcon';
import Window from './Window';
import NotepadModal from './NotepadModal';
import PhotoViewer from './PhotoViewer';
import Taskbar from './Taskbar';
import StartMenu from './StartMenu';
import './Desktop.css';

const Desktop = ({ items, onLogout, onShutdown }) => {
  const [openWindows, setOpenWindows] = useState([]);
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [windowZIndex, setWindowZIndex] = useState(100);
  const [iconPositions, setIconPositions] = useState({});
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [wallpaper, setWallpaper] = useState(null);

  const handleIconOpen = (item) => {
    // Check if window is already open
    const existing = openWindows.find(w => w.id === item.id);
    if (existing) {
      // If minimized, restore it
      if (minimizedWindows.includes(item.id)) {
        setMinimizedWindows(prev => prev.filter(id => id !== item.id));
      }
      // Bring to front
      handleWindowFocus(item.id);
      return;
    }

    // Add new window
    setOpenWindows([...openWindows, { ...item, zIndex: windowZIndex }]);
    setWindowZIndex(windowZIndex + 1);
  };

  const handleWindowClose = (itemId) => {
    setOpenWindows(openWindows.filter(w => w.id !== itemId));
    setMinimizedWindows(prev => prev.filter(id => id !== itemId));
  };

  const handleWindowMinimize = (itemId) => {
    if (!minimizedWindows.includes(itemId)) {
      setMinimizedWindows([...minimizedWindows, itemId]);
    }
  };

  const handleWindowFocus = (itemId) => {
    setOpenWindows(prevWindows =>
      prevWindows.map(w =>
        w.id === itemId ? { ...w, zIndex: windowZIndex } : w
      )
    );
    setWindowZIndex(windowZIndex + 1);
  };

  const handleIconPositionChange = (itemId, position) => {
    setIconPositions(prev => ({
      ...prev,
      [itemId]: position
    }));
  };

  const handleTaskbarClick = (itemId) => {
    const window = openWindows.find(w => w.id === itemId);
    if (!window) return;

    if (minimizedWindows.includes(itemId)) {
      // Restore from minimized
      setMinimizedWindows(prev => prev.filter(id => id !== itemId));
      handleWindowFocus(itemId);
    } else {
      // If already visible, minimize it
      setMinimizedWindows([...minimizedWindows, itemId]);
    }
  };

  const handleStartMenuToggle = () => {
    setIsStartMenuOpen(!isStartMenuOpen);
  };

  const handleStartMenuItemClick = (item) => {
    handleIconOpen(item);
    setIsStartMenuOpen(false);
  };

  const handleSetWallpaper = (imageSrc) => {
    setWallpaper(imageSrc);
  };

  return (
    <div className="desktop" style={{
      backgroundImage: wallpaper ? `url(${wallpaper})` : 'linear-gradient(135deg, #0078d7, #00a8e8)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      {/* Desktop Icons */}
      <div className="desktop-icons">
        {items.map((item) => (
          <DesktopIcon
            key={item.id}
            item={item}
            position={iconPositions[item.id]}
            onOpen={handleIconOpen}
            onPositionChange={handleIconPositionChange}
          />
        ))}
      </div>

      {/* Open Windows */}
      {openWindows.map((window) => {
        const isMinimized = minimizedWindows.includes(window.id);
        
        // Use PhotoViewer for images, Notepad for text files, Window for folders
        if (window.type === 'file' && window.icon === 'image') {
          return (
            <PhotoViewer
              key={window.id}
              item={window}
              onClose={() => handleWindowClose(window.id)}
              onMinimize={() => handleWindowMinimize(window.id)}
              onSetWallpaper={handleSetWallpaper}
              zIndex={window.zIndex}
              onFocus={() => handleWindowFocus(window.id)}
              style={{
                display: isMinimized ? 'none' : 'flex'
              }}
            />
          );
        } else if (window.type === 'file') {
          return (
            <NotepadModal
              key={window.id}
              item={window}
              onClose={() => handleWindowClose(window.id)}
              onMinimize={() => handleWindowMinimize(window.id)}
              zIndex={window.zIndex}
              onFocus={() => handleWindowFocus(window.id)}
              style={{
                display: isMinimized ? 'none' : 'flex'
              }}
            />
          );
        } else {
          return (
            <Window
              key={window.id}
              item={window}
              onClose={() => handleWindowClose(window.id)}
              onMinimize={() => handleWindowMinimize(window.id)}
              zIndex={window.zIndex}
              onFocus={() => handleWindowFocus(window.id)}
              onItemOpen={handleIconOpen}
              style={{
                display: isMinimized ? 'none' : 'flex'
              }}
            />
          );
        }
      })}

      {/* Taskbar - Always visible */}
      <Taskbar
        openWindows={openWindows}
        minimizedWindows={minimizedWindows}
        onTaskbarClick={handleTaskbarClick}
        onStartClick={handleStartMenuToggle}
      />

      {/* Start Menu */}
      {isStartMenuOpen && (
        <StartMenu
          items={items}
          onItemClick={handleStartMenuItemClick}
          onClose={() => setIsStartMenuOpen(false)}
          onLogout={onLogout}
          onShutdown={onShutdown}
        />
      )}
    </div>
  );
};

export default Desktop;

import { useState } from 'react';
import heroImage from '../assets/image2.jpg';
import './StartMenu.css';

const StartMenu = ({ items, onItemClick, onClose, onLogout, onShutdown }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const getAllItems = (items) => {
    let allItems = [];
    items.forEach(item => {
      allItems.push(item);
      if (item.children) {
        allItems = [...allItems, ...getAllItems(item.children)];
      }
    });
    return allItems;
  };

  const getFilesByCategory = () => {
    const allItems = getAllItems(items);
    const categories = {};
    
    allItems.forEach(item => {
      if (item.type === 'file') {
        const parent = findParent(items, item.id);
        const categoryName = parent ? parent.name : 'Other';
        if (!categories[categoryName]) {
          categories[categoryName] = [];
        }
        categories[categoryName].push(item);
      }
    });
    
    return categories;
  };

  const findParent = (items, childId, parent = null) => {
    for (const item of items) {
      if (item.children) {
        if (item.children.find(child => child.id === childId)) {
          return item;
        }
        const found = findParent(item.children, childId, item);
        if (found) return found;
      }
    }
    return parent;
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
      case 'code':
        return '💻';
      case 'computer':
        return '🖥️';
      default:
        return '📄';
    }
  };

  const handleItemClick = (item) => {
    onItemClick(item);
    onClose();
  };

  const handleSocialClick = (url) => {
    window.open(url, '_blank');
  };

  const systemApps = [
    { id: 'media-player', name: 'Media Player', icon: '🎬', type: 'app' },
    { id: 'music-player', name: 'Music Player', icon: '🎵', type: 'app' },
    { id: 'photos', name: 'Photos', icon: '🖼️', type: 'app' },
    { id: 'documents', name: 'Documents', icon: '📄', type: 'app' }
  ];

  const filesByCategory = getFilesByCategory();

  return (
    <>
      <div className="start-menu-overlay" onClick={onClose} />
      <div className="start-menu">
        <div className="start-menu-container">
          {/* Left Section - Folders and Apps (as rows) */}
          <div className="start-menu-left">
            <div className="start-menu-list">
              <div className="list-header">Folders & Apps</div>
              
              {/* Folders */}
              {items.filter(item => item.type === 'folder').map((item) => (
                <div
                  key={item.id}
                  className="file-item folder-row"
                  onClick={() => handleItemClick(item)}
                >
                  <span className="file-icon">{getFileIcon(item)}</span>
                  <span className="file-name">{item.name}</span>
                  {item.children && (
                    <span className="item-count">({item.children.length})</span>
                  )}
                </div>
              ))}

              {/* System Apps */}
              {systemApps.map((app) => (
                <div
                  key={app.id}
                  className="file-item app-row"
                  onClick={onClose}
                >
                  <span className="file-icon">{app.icon}</span>
                  <span className="file-name">{app.name}</span>
                </div>
              ))}
              
              {/* Social Links */}
              <div className="file-category social-links">
                <div className="category-name">Connect</div>
                <div 
                  className="file-item social-item"
                  onClick={() => handleSocialClick('https://www.linkedin.com/in/ragavan-a-860a4425b/')}
                >
                  <span className="file-icon">💼</span>
                  <span className="file-name">LinkedIn</span>
                </div>
                <div 
                  className="file-item social-item"
                  onClick={() => handleSocialClick('https://github.com/Ragavan55')}
                >
                  <span className="file-icon">💻</span>
                  <span className="file-name">GitHub</span>
                </div>
                <div 
                  className="file-item social-item"
                  onClick={() => handleSocialClick('https://instagram.com')}
                >
                  <span className="file-icon">📷</span>
                  <span className="file-name">Instagram</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="start-menu-actions">
              <button className="action-btn" onClick={onLogout}>
                <span className="action-icon">👤</span>
                <span>Logout</span>
              </button>
              <button className="action-btn" onClick={onShutdown}>
                <span className="action-icon">⏻</span>
                <span>Shut down</span>
              </button>
            </div>
          </div>

          {/* Right Section - All Files List */}
          <div className="start-menu-right">
            <div className="start-search-container">
              <input
                type="text"
                className="start-search"
                placeholder="Search programs and files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>

            <div className="files-section">
              <div className="list-header">All Files</div>
              {Object.entries(filesByCategory).map(([category, files]) => (
                <div key={category} className="file-category">
                  <div className="category-name">{category}</div>
                  {files.map(file => (
                    <div
                      key={file.id}
                      className="file-item"
                      onClick={() => handleItemClick(file)}
                    >
                      <span className="file-icon">{getFileIcon(file)}</span>
                      <span className="file-name">{file.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="user-section">
              <div className="user-info">
                <div className="user-avatar">
                  <img src={heroImage} alt="Ragavan A" />
                </div>
                <div className="user-details">
                  <div className="user-name">Ragavan A</div>
                  <div className="user-status">Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StartMenu;

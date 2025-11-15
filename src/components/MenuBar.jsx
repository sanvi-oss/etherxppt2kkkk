import React, { useState } from 'react';

const MenuBar = ({ isDark, onAction }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  const menus = {
    file: {
      name: 'File',
      items: [
        { id: 'new', label: 'New Presentation', icon: '📄', shortcut: 'Ctrl+N' },
        { id: 'open', label: 'Open', icon: '📂', shortcut: 'Ctrl+O' },
        { id: 'save', label: 'Save', icon: '💾', shortcut: 'Ctrl+S' },
        { id: 'saveas', label: 'Save As', icon: '💾', shortcut: 'Ctrl+Shift+S' },
        { id: 'divider1', type: 'divider' },
        { id: 'export', label: 'Export', icon: '📤', submenu: [
          { id: 'export-pdf', label: 'Export as PDF' },
          { id: 'export-pptx', label: 'Export as PPTX' },
          { id: 'export-images', label: 'Export as Images' }
        ]},
        { id: 'print', label: 'Print', icon: '🖨️', shortcut: 'Ctrl+P' },
        { id: 'divider2', type: 'divider' },
        { id: 'close', label: 'Close', icon: '✖️', shortcut: 'Ctrl+W' }
      ]
    },
    edit: {
      name: 'Edit',
      items: [
        { id: 'undo', label: 'Undo', icon: '↶', shortcut: 'Ctrl+Z' },
        { id: 'redo', label: 'Redo', icon: '↷', shortcut: 'Ctrl+Y' },
        { id: 'divider1', type: 'divider' },
        { id: 'cut', label: 'Cut', icon: '✂️', shortcut: 'Ctrl+X' },
        { id: 'copy', label: 'Copy', icon: '📋', shortcut: 'Ctrl+C' },
        { id: 'paste', label: 'Paste', icon: '📄', shortcut: 'Ctrl+V' },
        { id: 'duplicate', label: 'Duplicate', icon: '📑', shortcut: 'Ctrl+D' },
        { id: 'divider2', type: 'divider' },
        { id: 'selectall', label: 'Select All', icon: '☑️', shortcut: 'Ctrl+A' },
        { id: 'delete', label: 'Delete', icon: '🗑️', shortcut: 'Delete' },
        { id: 'divider3', type: 'divider' },
        { id: 'find', label: 'Find', icon: '🔍', shortcut: 'Ctrl+F' },
        { id: 'replace', label: 'Replace', icon: '🔄', shortcut: 'Ctrl+H' }
      ]
    },
    insert: {
      name: 'Insert',
      items: [
        { id: 'new-slide', label: 'New Slide', icon: '➕', shortcut: 'Ctrl+M' },
        { id: 'divider1', type: 'divider' },
        { id: 'text-box', label: 'Text Box', icon: '📝' },
        { id: 'image', label: 'Image', icon: '🖼️' },
        { id: 'shapes', label: 'Shapes', icon: '⬜', submenu: [
          { id: 'rectangle', label: 'Rectangle' },
          { id: 'circle', label: 'Circle' },
          { id: 'triangle', label: 'Triangle' },
          { id: 'arrow', label: 'Arrow' },
          { id: 'line', label: 'Line' }
        ]},
        { id: 'chart', label: 'Chart', icon: '📊', submenu: [
          { id: 'bar-chart', label: 'Bar Chart' },
          { id: 'line-chart', label: 'Line Chart' },
          { id: 'pie-chart', label: 'Pie Chart' },
          { id: 'area-chart', label: 'Area Chart' }
        ]},
        { id: 'table', label: 'Table', icon: '📋' },
        { id: 'divider2', type: 'divider' },
        { id: 'video', label: 'Video', icon: '🎥' },
        { id: 'audio', label: 'Audio', icon: '🔊' },
        { id: 'divider3', type: 'divider' },
        { id: 'hyperlink', label: 'Hyperlink', icon: '🔗', shortcut: 'Ctrl+K' },
        { id: 'comment', label: 'Comment', icon: '💬' }
      ]
    },
    animations: {
      name: 'Animations',
      items: [
        { id: 'add-animation', label: 'Add Animation', icon: '✨' },
        { id: 'divider1', type: 'divider' },
        { id: 'entrance', label: 'Entrance Effects', icon: '⬇️', submenu: [
          { id: 'fade-in', label: 'Fade In' },
          { id: 'fly-in', label: 'Fly In' },
          { id: 'zoom-in', label: 'Zoom In' },
          { id: 'bounce-in', label: 'Bounce In' },
          { id: 'rotate-in', label: 'Rotate In' }
        ]},
        { id: 'emphasis', label: 'Emphasis Effects', icon: '⚡', submenu: [
          { id: 'pulse', label: 'Pulse' },
          { id: 'spin', label: 'Spin' },
          { id: 'grow', label: 'Grow/Shrink' },
          { id: 'color-pulse', label: 'Color Pulse' }
        ]},
        { id: 'exit', label: 'Exit Effects', icon: '⬆️', submenu: [
          { id: 'fade-out', label: 'Fade Out' },
          { id: 'fly-out', label: 'Fly Out' },
          { id: 'zoom-out', label: 'Zoom Out' }
        ]},
        { id: 'divider2', type: 'divider' },
        { id: 'animation-pane', label: 'Animation Pane', icon: '🎬' },
        { id: 'preview', label: 'Preview', icon: '▶️' }
      ]
    }
  };

  const handleMenuClick = (menuId) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  const handleItemClick = (itemId, menuId) => {
    if (onAction) {
      onAction(itemId);
    }
    setActiveMenu(null);
  };

  const renderSubmenu = (items, parentId) => {
    return (
      <div className={`absolute left-full top-0 ml-1 ${isDark ? 'bg-gray-700' : 'bg-white'} border ${isDark ? 'border-gray-600' : 'border-gray-200'} rounded shadow-lg py-1 min-w-48`}>
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id, parentId)}
            className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600 text-gray-200' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-b px-2 py-1 flex items-center space-x-1 relative`}>
      {Object.entries(menus).map(([menuId, menu]) => (
        <div key={menuId} className="relative">
          <button
            onClick={() => handleMenuClick(menuId)}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              activeMenu === menuId
                ? isDark ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {menu.name}
          </button>

          {activeMenu === menuId && (
            <div className={`absolute top-full left-0 mt-1 ${isDark ? 'bg-gray-700' : 'bg-white'} border ${isDark ? 'border-gray-600' : 'border-gray-200'} rounded shadow-lg py-1 min-w-56 z-50`}>
              {menu.items.map(item => {
                if (item.type === 'divider') {
                  return <div key={item.id} className={`my-1 border-t ${isDark ? 'border-gray-600' : 'border-gray-200'}`}></div>;
                }

                return (
                  <div key={item.id} className="relative group">
                    <button
                      onClick={() => !item.submenu && handleItemClick(item.id, menuId)}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between ${isDark ? 'hover:bg-gray-600 text-gray-200' : 'hover:bg-gray-100 text-gray-700'}`}
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon && <span>{item.icon}</span>}
                        <span>{item.label}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {item.shortcut && (
                          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            {item.shortcut}
                          </span>
                        )}
                        {item.submenu && <span>▶</span>}
                      </div>
                    </button>
                    {item.submenu && (
                      <div className="hidden group-hover:block">
                        {renderSubmenu(item.submenu, menuId)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {/* Click outside to close */}
      {activeMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveMenu(null)}
        ></div>
      )}
    </div>
  );
};

export default MenuBar;
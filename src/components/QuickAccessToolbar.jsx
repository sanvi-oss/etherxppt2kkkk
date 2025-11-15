import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const QuickAccessToolbar = ({ isDark }) => {
  const { 
    undo, 
    redo, 
    copy, 
    cut, 
    paste, 
    autoSave, 
    startFromBeginning,
    canUndo, 
    canRedo, 
    hasClipboard,
    isAutoSaving,
    lastSaved
  } = usePresentation();

  const [showCustomize, setShowCustomize] = useState(false);
  const [quickAccessTools, setQuickAccessTools] = useState([
    'save', 'undo', 'redo', 'copy', 'paste', 'cut'
  ]);

  const availableTools = [
    { id: 'save', name: 'Save', icon: '💾', action: autoSave },
    { id: 'undo', name: 'Undo', icon: '↶', action: undo, disabled: !canUndo },
    { id: 'redo', name: 'Redo', icon: '↷', action: redo, disabled: !canRedo },
    { id: 'copy', name: 'Copy', icon: '📋', action: () => copy() },
    { id: 'cut', name: 'Cut', icon: '✂️', action: () => cut() },
    { id: 'paste', name: 'Paste', icon: '📄', action: paste, disabled: !hasClipboard },
    { id: 'start', name: 'Start from Beginning', icon: '⏮️', action: startFromBeginning },
    { id: 'new', name: 'New Slide', icon: '➕', action: () => window.dispatchEvent(new CustomEvent('addSlide')) },
    { id: 'delete', name: 'Delete', icon: '🗑️', action: () => window.dispatchEvent(new CustomEvent('deleteSelected')) },
    { id: 'bold', name: 'Bold', icon: 'B', action: () => window.dispatchEvent(new CustomEvent('formatText', { detail: 'bold' })) },
    { id: 'italic', name: 'Italic', icon: 'I', action: () => window.dispatchEvent(new CustomEvent('formatText', { detail: 'italic' })) },
    { id: 'underline', name: 'Underline', icon: 'U', action: () => window.dispatchEvent(new CustomEvent('formatText', { detail: 'underline' })) }
  ];

  const toggleTool = (toolId) => {
    if (quickAccessTools.includes(toolId)) {
      setQuickAccessTools(quickAccessTools.filter(id => id !== toolId));
    } else {
      setQuickAccessTools([...quickAccessTools, toolId]);
    }
  };

  const formatLastSaved = () => {
    const now = new Date();
    const diff = now - lastSaved;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    if (minutes < 60) return `${minutes} minutes ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} border-b px-4 py-1 flex items-center justify-between`}>
      {/* Quick Access Tools */}
      <div className="flex items-center space-x-1">
        {quickAccessTools.map(toolId => {
          const tool = availableTools.find(t => t.id === toolId);
          if (!tool) return null;
          
          return (
            <button
              key={tool.id}
              onClick={tool.action}
              disabled={tool.disabled}
              className={`p-2 rounded transition-colors ${
                tool.disabled
                  ? isDark
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-gray-400 cursor-not-allowed'
                  : isDark
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
              }`}
              title={tool.name}
            >
              <span className="text-sm font-medium">{tool.icon}</span>
            </button>
          );
        })}
        
        {/* Customize Button */}
        <button
          onClick={() => setShowCustomize(!showCustomize)}
          className={`p-2 rounded transition-colors ${
            isDark
              ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
              : 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
          }`}
          title="Customize Quick Access Toolbar"
        >
          <span className="text-xs">⚙️</span>
        </button>
      </div>

      {/* Auto-save Status */}
      <div className="flex items-center space-x-3">
        {isAutoSaving && (
          <div className={`flex items-center space-x-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
            <span className="text-xs">Saving...</span>
          </div>
        )}
        
        <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          Last saved: {formatLastSaved()}
        </div>
      </div>

      {/* Customize Panel */}
      {showCustomize && (
        <div className={`absolute top-full left-4 mt-1 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg shadow-lg p-4 z-50`} style={{ width: '300px' }}>
          <div className="flex justify-between items-center mb-3">
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Customize Quick Access Toolbar
            </h4>
            <button
              onClick={() => setShowCustomize(false)}
              className={`text-gray-500 hover:text-gray-700 ${isDark ? 'hover:text-gray-300' : ''}`}
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {availableTools.map(tool => (
              <label key={tool.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quickAccessTools.includes(tool.id)}
                  onChange={() => toggleTool(tool.id)}
                  className="rounded"
                />
                <span className="text-sm">{tool.icon}</span>
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {tool.name}
                </span>
              </label>
            ))}
          </div>
          
          <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
            <button
              onClick={() => {
                setQuickAccessTools(['save', 'undo', 'redo', 'copy', 'paste', 'cut']);
                setShowCustomize(false);
              }}
              className={`text-xs ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
            >
              Reset to Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickAccessToolbar;
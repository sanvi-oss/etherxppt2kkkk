import React, { useState, useEffect } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const ClipboardManager = ({ selectedElement, selectedSlide, isDark }) => {
  const { copy, cut, paste, clipboard, hasClipboard } = usePresentation();
  const [showClipboard, setShowClipboard] = useState(false);

  const handleCopy = () => {
    if (selectedElement) {
      copy(selectedElement, 'element');
    } else if (selectedSlide !== null) {
      copy(selectedSlide, 'slide');
    }
  };

  const handleCut = () => {
    if (selectedElement) {
      cut(selectedElement, 'element');
    } else if (selectedSlide !== null) {
      cut(selectedSlide, 'slide');
    }
  };

  const handlePaste = () => {
    paste();
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'c':
            e.preventDefault();
            handleCopy();
            break;
          case 'x':
            e.preventDefault();
            handleCut();
            break;
          case 'v':
            e.preventDefault();
            handlePaste();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement, selectedSlide]);

  const formatClipboardPreview = () => {
    if (!clipboard) return 'Empty';
    
    if (clipboard.type === 'element') {
      return `${clipboard.data.type}: ${clipboard.data.content || 'Element'}`;
    } else if (clipboard.type === 'slide') {
      return `Slide: ${clipboard.data.title}`;
    }
    
    return 'Unknown item';
  };

  return (
    <div className="relative">
      {/* Clipboard Actions */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleCopy}
          disabled={!selectedElement && selectedSlide === null}
          className={`px-3 py-2 rounded text-sm flex items-center space-x-1 transition-colors ${
            !selectedElement && selectedSlide === null
              ? isDark
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 cursor-not-allowed'
              : isDark
              ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
              : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
          }`}
          title="Copy (Ctrl+C)"
        >
          <span>📋</span>
          <span>Copy</span>
        </button>

        <button
          onClick={handleCut}
          disabled={!selectedElement && selectedSlide === null}
          className={`px-3 py-2 rounded text-sm flex items-center space-x-1 transition-colors ${
            !selectedElement && selectedSlide === null
              ? isDark
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 cursor-not-allowed'
              : isDark
              ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
              : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
          }`}
          title="Cut (Ctrl+X)"
        >
          <span>✂️</span>
          <span>Cut</span>
        </button>

        <button
          onClick={handlePaste}
          disabled={!hasClipboard}
          className={`px-3 py-2 rounded text-sm flex items-center space-x-1 transition-colors ${
            !hasClipboard
              ? isDark
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 cursor-not-allowed'
              : isDark
              ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
              : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
          }`}
          title="Paste (Ctrl+V)"
        >
          <span>📄</span>
          <span>Paste</span>
        </button>

        {/* Clipboard Preview */}
        <button
          onClick={() => setShowClipboard(!showClipboard)}
          className={`px-2 py-2 rounded text-sm transition-colors ${
            isDark
              ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
              : 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
          }`}
          title="Show clipboard contents"
        >
          <span>📋</span>
        </button>
      </div>

      {/* Clipboard Preview Panel */}
      {showClipboard && (
        <div className={`absolute top-full right-0 mt-2 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg shadow-lg p-4 z-50`} style={{ width: '250px' }}>
          <div className="flex justify-between items-center mb-3">
            <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Clipboard
            </h4>
            <button
              onClick={() => setShowClipboard(false)}
              className={`text-gray-500 hover:text-gray-700 ${isDark ? 'hover:text-gray-300' : ''}`}
            >
              ✕
            </button>
          </div>

          <div className={`p-3 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
            {hasClipboard ? (
              <div>
                <div className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  {clipboard.type === 'element' ? 'Element' : 'Slide'}
                </div>
                <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {formatClipboardPreview()}
                </div>
                <div className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  Copied {new Date(clipboard.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ) : (
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Clipboard is empty
              </div>
            )}
          </div>

          {hasClipboard && (
            <div className="mt-3 flex space-x-2">
              <button
                onClick={handlePaste}
                className={`flex-1 px-3 py-2 rounded text-sm transition-colors ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                Paste
              </button>
              <button
                onClick={() => {
                  // Clear clipboard
                  window.dispatchEvent(new CustomEvent('clearClipboard'));
                  setShowClipboard(false);
                }}
                className={`px-3 py-2 rounded text-sm transition-colors ${
                  isDark
                    ? 'bg-gray-600 hover:bg-gray-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClipboardManager;
import React, { useState } from 'react';

const KeyboardShortcuts = ({ isDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { category: 'Slide Management', items: [
      { keys: 'Enter', description: 'Add new slide after current' },
      { keys: 'Ctrl + Enter', description: 'Add new slide at end' },
      { keys: 'Shift + Delete', description: 'Delete current slide' },
      { keys: 'Ctrl + M', description: 'New slide' },
      { keys: 'Ctrl + D', description: 'Duplicate slide' }
    ]},
    { category: 'Navigation', items: [
      { keys: '→ or PageDown', description: 'Next slide' },
      { keys: '← or PageUp', description: 'Previous slide' },
      { keys: 'Home', description: 'First slide' },
      { keys: 'End', description: 'Last slide' }
    ]},
    { category: 'Presentation', items: [
      { keys: 'F5', description: 'Start from beginning' },
      { keys: 'Shift + F5', description: 'Present from current' },
      { keys: 'Esc', description: 'Exit presentation' },
      { keys: 'Space', description: 'Next slide in presentation' }
    ]},
    { category: 'Editing', items: [
      { keys: 'Ctrl + Z', description: 'Undo' },
      { keys: 'Ctrl + Y', description: 'Redo' },
      { keys: 'Ctrl + C', description: 'Copy' },
      { keys: 'Ctrl + X', description: 'Cut' },
      { keys: 'Ctrl + V', description: 'Paste' },
      { keys: 'Delete', description: 'Delete selected element' }
    ]},
    { category: 'File Operations', items: [
      { keys: 'Ctrl + S', description: 'Save presentation' },
      { keys: 'Ctrl + N', description: 'New presentation' },
      { keys: 'Ctrl + O', description: 'Open presentation' },
      { keys: 'Ctrl + P', description: 'Print' }
    ]}
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-3 py-1 text-sm rounded flex items-center space-x-1 transition-colors ${
          isDark 
            ? 'text-gray-300 hover:bg-gray-700' 
            : 'text-gray-700 hover:bg-gray-100'
        }`}
        title="Keyboard Shortcuts"
      >
        <span>⌨️</span>
        <span>Shortcuts</span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          
          <div className={`absolute right-0 top-full mt-2 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg shadow-xl z-50 w-96 max-h-96 overflow-y-auto`}>
            <div className={`sticky top-0 ${isDark ? 'bg-gray-800' : 'bg-white'} border-b ${isDark ? 'border-gray-700' : 'border-gray-200'} p-4`}>
              <div className="flex justify-between items-center">
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Keyboard Shortcuts
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {shortcuts.map((category, idx) => (
                <div key={idx}>
                  <h4 className={`font-medium text-sm mb-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {category.category}
                  </h4>
                  <div className="space-y-2">
                    {category.items.map((shortcut, sidx) => (
                      <div key={sidx} className="flex justify-between items-center">
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {shortcut.description}
                        </span>
                        <kbd className={`px-2 py-1 text-xs rounded ${isDark ? 'bg-gray-700 text-gray-300 border-gray-600' : 'bg-gray-100 text-gray-700 border-gray-300'} border font-mono`}>
                          {shortcut.keys}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={`sticky bottom-0 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} border-t p-3`}>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                💡 Tip: Press Enter to quickly add a new slide after the current one
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default KeyboardShortcuts;
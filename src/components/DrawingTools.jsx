import React, { useState } from 'react';

const DrawingTools = ({ selectedTool, setSelectedTool, isDark }) => {
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [fillColor, setFillColor] = useState('#ffffff');

  const shapes = [
    { id: 'rectangle', name: 'Rectangle', icon: '▭' },
    { id: 'circle', name: 'Circle', icon: '◯' },
    { id: 'triangle', name: 'Triangle', icon: '△' },
    { id: 'line', name: 'Line', icon: '─' },
    { id: 'arrow', name: 'Arrow', icon: '→' },
    { id: 'star', name: 'Star', icon: '★' },
    { id: 'polygon', name: 'Polygon', icon: '⬟' },
    { id: 'hexagon', name: 'Hexagon', icon: '⬡' }
  ];

  return (
    <div className={`p-4 rounded border space-y-4 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
        Drawing Tools
      </h3>

      {/* Shapes Grid */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Shapes
        </label>
        <div className="grid grid-cols-4 gap-2">
          {shapes.map(shape => (
            <button
              key={shape.id}
              onClick={() => {
                setSelectedTool(`shape-${shape.id}`);
                window.dispatchEvent(new CustomEvent('selectShape', { detail: shape.id }));
              }}
              className={`p-3 rounded transition-all text-lg ${
                selectedTool === `shape-${shape.id}`
                  ? 'bg-blue-600 text-white shadow-lg'
                  : isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title={shape.name}
            >
              {shape.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Stroke Width */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Border Width: {strokeWidth}px
        </label>
        <input
          type="range"
          min="1"
          max="20"
          value={strokeWidth}
          onChange={(e) => {
            setStrokeWidth(parseInt(e.target.value));
            window.dispatchEvent(new CustomEvent('updateStrokeWidth', { detail: parseInt(e.target.value) }));
          }}
          className="w-full"
        />
      </div>

      {/* Stroke Color */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Border Color
        </label>
        <input
          type="color"
          value={strokeColor}
          onChange={(e) => {
            setStrokeColor(e.target.value);
            window.dispatchEvent(new CustomEvent('updateStrokeColor', { detail: e.target.value }));
          }}
          className="w-full h-10 border rounded cursor-pointer"
        />
      </div>

      {/* Fill Color */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Fill Color
        </label>
        <input
          type="color"
          value={fillColor}
          onChange={(e) => {
            setFillColor(e.target.value);
            window.dispatchEvent(new CustomEvent('updateFillColor', { detail: e.target.value }));
          }}
          className="w-full h-10 border rounded cursor-pointer"
        />
      </div>

      {/* Drawing Mode Info */}
      <div className={`p-3 rounded text-sm ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-blue-50 text-blue-700'}`}>
        <p className="font-medium mb-1">💡 Drawing Tips:</p>
        <ul className="text-xs space-y-1">
          <li>• Click and drag to draw shapes</li>
          <li>• Hold Shift to maintain aspect ratio</li>
          <li>• Double-click to edit shape properties</li>
        </ul>
      </div>
    </div>
  );
};

export default DrawingTools;

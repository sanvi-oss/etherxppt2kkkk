import React, { useState } from 'react';

const FormatPanel = ({ selectedElement, onFormatChange, isDark }) => {
  const fontFamilies = [
    'Arial',
    'Calibri',
    'Times New Roman',
    'Helvetica',
    'Georgia',
    'Verdana',
    'Courier New',
    'Comic Sans MS',
    'Impact',
    'Trebuchet MS'
  ];

  const fontSizes = ['8', '10', '12', '14', '16', '18', '20', '24', '28', '32', '36', '44', '48', '60', '72'];

  const alignments = [
    { id: 'left', label: 'Left', icon: '⬅️' },
    { id: 'center', label: 'Center', icon: '↔️' },
    { id: 'right', label: 'Right', icon: '➡️' },
    { id: 'justify', label: 'Justify', icon: '⊣' }
  ];

  const listStyles = [
    { id: 'none', label: 'None', icon: '•' },
    { id: 'bullet', label: 'Bullets', icon: '◆' },
    { id: 'number', label: 'Numbering', icon: '1' }
  ];

  if (!selectedElement || selectedElement.type !== 'text') {
    return (
      <div className={`p-4 rounded border ${isDark ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-gray-100 border-gray-300 text-gray-600'}`}>
        <p className="text-sm">Select a text element to format</p>
      </div>
    );
  }

  return (
    <div className={`p-4 rounded border space-y-4 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      {/* Font Family */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Font
        </label>
        <select
          value={selectedElement.fontFamily || 'Arial'}
          onChange={(e) => onFormatChange('fontFamily', e.target.value)}
          className={`w-full px-3 py-2 border rounded text-sm ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          {fontFamilies.map(font => (
            <option key={font} value={font}>{font}</option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Size
        </label>
        <select
          value={selectedElement.fontSize || '16'}
          onChange={(e) => onFormatChange('fontSize', parseInt(e.target.value))}
          className={`w-full px-3 py-2 border rounded text-sm ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          {fontSizes.map(size => (
            <option key={size} value={size}>{size}pt</option>
          ))}
        </select>
      </div>

      {/* Text Color */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Color
        </label>
        <input
          type="color"
          value={selectedElement.color || '#000000'}
          onChange={(e) => onFormatChange('color', e.target.value)}
          className="w-full h-10 border rounded cursor-pointer"
        />
      </div>

      {/* Text Style */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Style
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => onFormatChange('bold', !selectedElement.bold)}
            className={`px-3 py-2 rounded font-bold transition-all ${
              selectedElement.bold
                ? 'bg-blue-600 text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            B
          </button>
          <button
            onClick={() => onFormatChange('italic', !selectedElement.italic)}
            className={`px-3 py-2 rounded italic transition-all ${
              selectedElement.italic
                ? 'bg-blue-600 text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            I
          </button>
          <button
            onClick={() => onFormatChange('underline', !selectedElement.underline)}
            className={`px-3 py-2 rounded underline transition-all ${
              selectedElement.underline
                ? 'bg-blue-600 text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            U
          </button>
        </div>
      </div>

      {/* Alignment */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Alignment
        </label>
        <div className="flex gap-2">
          {alignments.map(align => (
            <button
              key={align.id}
              onClick={() => onFormatChange('alignment', align.id)}
              className={`px-3 py-2 rounded transition-all ${
                selectedElement.alignment === align.id
                  ? 'bg-blue-600 text-white'
                  : isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              title={align.label}
            >
              {align.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Line Spacing */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Line Spacing
        </label>
        <select
          value={selectedElement.lineHeight || '1.5'}
          onChange={(e) => onFormatChange('lineHeight', parseFloat(e.target.value))}
          className={`w-full px-3 py-2 border rounded text-sm ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="1">Single</option>
          <option value="1.5">1.5 Lines</option>
          <option value="2">Double</option>
          <option value="1.15">1.15 Lines</option>
        </select>
      </div>

      {/* List Style */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          List Style
        </label>
        <select
          value={selectedElement.listStyle || 'none'}
          onChange={(e) => onFormatChange('listStyle', e.target.value)}
          className={`w-full px-3 py-2 border rounded text-sm ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          {listStyles.map(style => (
            <option key={style.id} value={style.id}>{style.label}</option>
          ))}
        </select>
      </div>

      {/* Letter Spacing */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Letter Spacing
        </label>
        <input
          type="range"
          min="-2"
          max="10"
          step="0.5"
          value={selectedElement.letterSpacing || 0}
          onChange={(e) => onFormatChange('letterSpacing', parseFloat(e.target.value))}
          className="w-full"
        />
        <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {(selectedElement.letterSpacing || 0)}px
        </div>
      </div>
    </div>
  );
};

export default FormatPanel;

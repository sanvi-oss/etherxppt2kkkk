import React, { useState } from 'react';

const Toolbar = ({ selectedTool, setSelectedTool, isDark, onNewSlide, onReset, onShowLayouts, onShowFormat, onShowDrawing, onShowAddIns }) => {
  const [language, setLanguage] = useState('en');
  const [isRecording, setIsRecording] = useState(false);

  // Removed duplicate tools - now handled by menu bar

  // Chart types and animations now handled by menu bar

  // Voice recording now handled by dedicated voice recorder component

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-b px-4 py-2 flex items-center space-x-4 overflow-x-auto`}>

      {/* Slide Management */}
      <div className="flex space-x-2">
        <button 
          onClick={onNewSlide}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Add new slide (Ctrl+Shift+N)"
        >
          <span>➕</span>
          <span>New Slide</span>
        </button>
        <button 
          onClick={onReset}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Reset current slide"
        >
          <span>🔄</span>
          <span>Reset</span>
        </button>
        <button 
          onClick={onShowLayouts}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Change slide layout"
        >
          <span>📐</span>
          <span>Layout</span>
        </button>
      </div>

      
      {/* Tools */}
      <div className="flex space-x-1">
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => {
              if (tool.id === 'voice') {
                startVoiceRecording();
              } else {
                setSelectedTool(tool.id);
              }
            }}
            className={`px-3 py-2 rounded text-sm flex items-center space-x-1 transition-all duration-200 ${
              selectedTool === tool.id 
                ? isDark
                  ? 'bg-blue-600 text-white border border-blue-500 shadow-lg'
                  : 'bg-blue-100 text-blue-700 border border-blue-300 shadow-md'
                : isDark
                ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                : 'text-gray-700 hover:bg-gray-100'
            } ${tool.id === 'voice' && isRecording ? (isDark ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700') : ''}`}
          >
            <span>{tool.icon}</span>
            <span>{tool.name}</span>
          </button>
        ))}
      </div>
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Chart Types (show when chart tool selected) */}
      {selectedTool === 'chart' && (
        <div className="flex space-x-1">
          {chartTypes.map(chart => (
            <button
              key={chart.id}
              onClick={() => window.dispatchEvent(new CustomEvent('insertChart', { detail: chart.id }))}
              className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 flex items-center space-x-1"
              title={chart.name}
            >
              <span>{chart.icon}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* Animation Types (show when animation tool selected) */}
      {selectedTool === 'animation' && (
        <div className="flex space-x-1">
          <select 
            onChange={(e) => window.dispatchEvent(new CustomEvent('addAnimation', { detail: e.target.value }))}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="">Select Animation</option>
            {animations.map(anim => (
              <option key={anim} value={anim}>{anim}</option>
            ))}
          </select>
        </div>
      )}
      
      <div className="w-px h-6 bg-gray-300"></div>
      
      {/* Text Format Options */}
      <div className="flex space-x-2">
        <button
          onClick={onShowFormat}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Text formatting options"
        >
          <span>🔤</span>
          <span>Format</span>
        </button>
        <button
          onClick={onShowDrawing}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Drawing tools"
        >
          <span>🎨</span>
          <span>Draw</span>
        </button>
        <button
          onClick={onShowAddIns}
          className={`px-3 py-1 text-sm rounded flex items-center gap-1 transition-all ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          title="Add-ins marketplace"
        >
          <span>🔌</span>
          <span>Add-ins</span>
        </button>
      </div>

      
      {/* Voice Status */}
      {isRecording && (
        <div className="flex items-center space-x-2 text-red-600">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
          <span className="text-sm">Recording...</span>
        </div>
      )}
    </div>
  );
};

export default Toolbar;
import React from 'react';

const TextFormatToolbar = ({ isDark, onFormat }) => {
  return (
    <div className={`flex items-center gap-2 p-2 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'} border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
      <select onChange={(e) => onFormat('fontFamily', e.target.value)} className={`px-2 py-1 rounded text-sm ${isDark ? 'bg-gray-600' : 'bg-white'}`}>
        <option>Arial</option>
        <option>Times New Roman</option>
        <option>Calibri</option>
        <option>Georgia</option>
        <option>Verdana</option>
      </select>
      <input type="number" defaultValue="16" onChange={(e) => onFormat('fontSize', e.target.value + 'px')} className={`w-16 px-2 py-1 rounded text-sm ${isDark ? 'bg-gray-600' : 'bg-white'}`} />
      <button onClick={() => onFormat('fontWeight', 'bold')} className="px-2 py-1 font-bold border rounded hover:bg-blue-500 hover:text-white">B</button>
      <button onClick={() => onFormat('fontStyle', 'italic')} className="px-2 py-1 italic border rounded hover:bg-blue-500 hover:text-white">I</button>
      <button onClick={() => onFormat('textDecoration', 'underline')} className="px-2 py-1 underline border rounded hover:bg-blue-500 hover:text-white">U</button>
      <button onClick={() => onFormat('textAlign', 'left')} className="px-2 py-1 border rounded hover:bg-blue-500 hover:text-white">←</button>
      <button onClick={() => onFormat('textAlign', 'center')} className="px-2 py-1 border rounded hover:bg-blue-500 hover:text-white">↔</button>
      <button onClick={() => onFormat('textAlign', 'right')} className="px-2 py-1 border rounded hover:bg-blue-500 hover:text-white">→</button>
    </div>
  );
};

export default TextFormatToolbar;

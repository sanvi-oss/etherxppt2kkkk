import React, { useState, useEffect } from 'react';

const SlideEditor = ({ slide, isDark, currentSlide, onSlideUpdate, onElementSelect }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(slide?.content || '');
  const [editingElement, setEditingElement] = useState(null);
  const [elements, setElements] = useState(slide?.elements || []);

  useEffect(() => {
    setElements(slide?.elements || []);
  }, [slide]);

  const handleTitleClick = () => {
    setIsEditing(true);
    setEditText(slide?.content || '');
  };

  const handleSave = () => {
    onSlideUpdate({
      ...slide,
      content: editText,
      elements
    });
    setIsEditing(false);
  };

  const handleContentClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newTextElement = {
      id: Date.now(),
      type: 'text',
      content: 'Type your text here',
      x: x - 100,
      y: y - 20,
      width: 200,
      height: 40,
      fontSize: 18,
      color: isDark ? '#ffffff' : '#000000'
    };
    
    const updatedElements = [...elements, newTextElement];
    setElements(updatedElements);
    setEditingElement(newTextElement.id);
    setEditText('Type your text here');
    
    onSlideUpdate({
      ...slide,
      elements: updatedElements
    });
  };

  const handleElementSave = () => {
    const updatedElements = elements.map(el => 
      el.id === editingElement ? { ...el, content: editText } : el
    );
    setElements(updatedElements);
    onSlideUpdate({
      ...slide,
      elements: updatedElements
    });
    setEditingElement(null);
  };

  const renderLayout = () => {
    const layout = slide?.layout || 'titleContent';
    const bgColor = slide?.background || '#ffffff';
    const txtColor = slide?.textColor || '#000000';

    switch (layout) {
      case 'title':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-12" style={{ backgroundColor: bgColor, color: txtColor }}>
            <input type="text" value={slide?.title || 'Title'} onChange={(e) => onSlideUpdate({ ...slide, title: e.target.value })} className="text-5xl font-bold text-center w-full bg-transparent border-b-2 border-dashed mb-6 outline-none" style={{ color: txtColor }} />
            <input type="text" value={slide?.content || 'Subtitle'} onChange={(e) => onSlideUpdate({ ...slide, content: e.target.value })} className="text-2xl text-center w-3/4 bg-transparent border-b border-dashed outline-none" style={{ color: txtColor }} />
          </div>
        );
      case 'comparison':
        return (
          <div className="w-full h-full flex flex-col p-8" style={{ backgroundColor: bgColor, color: txtColor }}>
            <input type="text" value={slide?.title || 'Comparison'} onChange={(e) => onSlideUpdate({ ...slide, title: e.target.value })} className="text-3xl font-bold mb-6 bg-transparent border-b-2 border-dashed outline-none" style={{ color: txtColor }} />
            <div className="flex-1 flex gap-4">
              <div className="flex-1 flex flex-col">
                <div className="bg-blue-500 text-white p-3 rounded-t font-semibold">Option A</div>
                <textarea className="flex-1 p-4 border-2 border-blue-500 rounded-b outline-none" placeholder="Add comparison points..." style={{ backgroundColor: bgColor, color: txtColor }}></textarea>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="bg-green-500 text-white p-3 rounded-t font-semibold">Option B</div>
                <textarea className="flex-1 p-4 border-2 border-green-500 rounded-b outline-none" placeholder="Add comparison points..." style={{ backgroundColor: bgColor, color: txtColor }}></textarea>
              </div>
            </div>
          </div>
        );
      case 'twoContent':
        return (
          <div className="w-full h-full flex flex-col p-8" style={{ backgroundColor: bgColor, color: txtColor }}>
            <input type="text" value={slide?.title || 'Two Content'} onChange={(e) => onSlideUpdate({ ...slide, title: e.target.value })} className="text-3xl font-bold mb-6 bg-transparent border-b-2 border-dashed outline-none" style={{ color: txtColor }} />
            <div className="flex-1 flex gap-4">
              <textarea className="flex-1 p-4 border-2 border-dashed rounded outline-none" placeholder="Left content..." style={{ backgroundColor: bgColor, color: txtColor }}></textarea>
              <textarea className="flex-1 p-4 border-2 border-dashed rounded outline-none" placeholder="Right content..." style={{ backgroundColor: bgColor, color: txtColor }}></textarea>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-full relative" style={{ backgroundColor: bgColor, color: txtColor }}>
            <div className="absolute top-12 left-12 right-12">
              {isEditing ? (
                <textarea value={editText} onChange={(e) => setEditText(e.target.value)} onBlur={handleSave} className="w-full p-4 text-2xl text-center border-2 border-blue-500 rounded" autoFocus style={{ backgroundColor: bgColor, color: txtColor }} />
              ) : (
                <div onClick={handleTitleClick} className="p-4 text-2xl font-bold text-center border-2 border-dashed rounded cursor-pointer hover:border-blue-400" style={{ borderColor: txtColor + '40', color: txtColor }}>
                  {slide?.content || 'Click to add title'}
                </div>
              )}
            </div>
            <div className="absolute top-32 left-12 right-12 bottom-12">
              {elements.map(element => (
                <div key={element.id} className="absolute z-10" style={{ left: element.x, top: element.y, width: element.width, height: element.height }}>
                  {element.type === 'image' ? (
                    <img src={element.src} alt="slide" className="w-full h-full object-cover rounded border-2 border-gray-300" />
                  ) : element.type === 'shape' ? (
                    <div className="w-full h-full flex items-center justify-center text-6xl" style={{ color: element.color }}>
                      {element.shape === 'circle' && '⭕'}
                      {element.shape === 'square' && '⬜'}
                      {element.shape === 'triangle' && '🔺'}
                      {element.shape === 'star' && '⭐'}
                      {element.shape === 'heart' && '❤️'}
                      {element.shape === 'arrow' && '➡️'}
                      {element.shape === 'diamond' && '💎'}
                      {element.shape === 'pentagon' && '⬟'}
                    </div>
                  ) : element.type === 'chart' ? (
                    <div className="w-full h-full border-2 border-gray-300 rounded p-2 bg-white">
                      <div className="text-xs font-bold mb-1 text-gray-700">{element.chartType} Chart</div>
                      {(element.chartType === 'pie' || element.chartType === 'doughnut') ? (
                        <div className="flex items-center justify-center h-[calc(100%-20px)]">
                          <svg viewBox="0 0 100 100" className="w-full h-full">
                            {element.data.map((val, i) => {
                              const total = element.data.reduce((a, b) => a + b, 0);
                              const angle = (val / total) * 360;
                              const prevAngles = element.data.slice(0, i).reduce((sum, v) => sum + (v / total) * 360, 0);
                              const x1 = 50 + 40 * Math.cos((prevAngles - 90) * Math.PI / 180);
                              const y1 = 50 + 40 * Math.sin((prevAngles - 90) * Math.PI / 180);
                              const x2 = 50 + 40 * Math.cos((prevAngles + angle - 90) * Math.PI / 180);
                              const y2 = 50 + 40 * Math.sin((prevAngles + angle - 90) * Math.PI / 180);
                              const largeArc = angle > 180 ? 1 : 0;
                              return (
                                <path key={i} d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'][i % 6]} />
                              );
                            })}
                            {element.chartType === 'doughnut' && <circle cx="50" cy="50" r="20" fill="white" />}
                          </svg>
                        </div>
                      ) : (
                        <div className="flex items-end justify-around h-[calc(100%-20px)] gap-1">
                          {element.data.map((val, i) => (
                            <div key={i} className="flex-1 rounded-t" style={{ height: `${val}%`, backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'][i % 6] }}></div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : editingElement === element.id ? (
                    <textarea value={editText} onChange={(e) => setEditText(e.target.value)} onBlur={handleElementSave} className="w-full h-full p-2 border-2 border-blue-500 rounded" style={{ fontSize: element.fontSize, color: element.color }} autoFocus />
                  ) : (
                    <div onClick={() => { setEditingElement(element.id); setEditText(element.content); if (onElementSelect) onElementSelect(element); }} className="p-2 border-2 border-transparent hover:border-blue-300 cursor-pointer" style={{ fontSize: element.fontSize, color: element.color }}>
                      {element.content}
                    </div>
                  )}
                </div>
              ))}
              {elements.length === 0 && (
                <div className="w-full h-full border-2 border-dashed rounded flex items-center justify-center cursor-pointer hover:border-blue-400" style={{ borderColor: txtColor + '40' }} onClick={handleContentClick}>
                  <div className="text-center" style={{ color: txtColor + '80' }}>
                    <div className="text-2xl mb-2">✏️</div>
                    <div className="text-lg font-medium">Click to add content</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  const getBorderClass = () => {
    const border = slide?.border || 'none';
    switch (border) {
      case 'solid-thin': return 'border-2 border-black';
      case 'solid-thick': return 'border-4 border-black';
      case 'dashed': return 'border-2 border-dashed border-black';
      case 'dotted': return 'border-2 border-dotted border-black';
      case 'double': return 'border-4 border-double border-black';
      case 'shadow': return 'border-2 border-black shadow-2xl';
      default: return 'border border-gray-300';
    }
  };

  return (
    <div className={isDark ? 'flex-1 bg-gray-900 p-4 flex items-center justify-center overflow-auto' : 'flex-1 bg-gray-100 p-4 flex items-center justify-center overflow-auto'}>
      <div className="shadow-lg" style={{ width: '960px', height: '540px' }}>
        <div className={`w-full h-full relative ${getBorderClass()}`}>
          {renderLayout()}
          <div className="absolute bottom-2 right-2 text-xs" style={{ color: slide?.textColor || '#999' }}>
            Slide {currentSlide + 1}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideEditor;
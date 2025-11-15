import React, { useEffect } from 'react';

const Sidebar = ({ slides, currentSlide, setCurrentSlide, addSlide, deleteSlide, isDark }) => {
  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setCurrentSlide(index);
    } else if (e.key === 'Delete' && slides.length > 1) {
      e.preventDefault();
      deleteSlide(index);
    }
  };

  const scrollToSlide = (index) => {
    setTimeout(() => {
      const slideElement = document.querySelector(`[data-slide-index="${index}"]`);
      const container = document.querySelector('.slide-thumbnails-container');
      if (slideElement && container) {
        const containerRect = container.getBoundingClientRect();
        const elementRect = slideElement.getBoundingClientRect();
        
        if (elementRect.top < containerRect.top || elementRect.bottom > containerRect.bottom) {
          slideElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
          });
        }
      }
    }, 100);
  };

  useEffect(() => {
    scrollToSlide(currentSlide);
  }, [currentSlide]);

  return (
    <div className={`sidebar w-64 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-300'} border-r flex flex-col`}>
      {/* Header */}
      <div className={`p-3 border-b ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-300 bg-white'}`}>
        <div className="flex justify-between items-center mb-2">
          <h3 className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Slides</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${
            isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
          }`}>
            {currentSlide + 1} / {slides.length}
          </span>
        </div>
        <div className="mt-2 space-y-2">
          <button 
            onClick={addSlide}
            className={`w-full px-3 py-2 rounded text-sm font-medium transition-colors ${
              isDark 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            + New Slide
          </button>
          
          {slides.length > 5 && (
            <div className="flex space-x-1">
              <button
                onClick={() => {
                  const container = document.querySelector('.slide-thumbnails-container');
                  if (container) {
                    container.scrollBy({ top: -200, behavior: 'smooth' });
                  }
                }}
                className={`flex-1 px-2 py-1 rounded text-xs transition-colors ${
                  isDark 
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
                title="Scroll up"
              >
                ↑
              </button>
              <button
                onClick={() => {
                  const container = document.querySelector('.slide-thumbnails-container');
                  if (container) {
                    container.scrollBy({ top: 200, behavior: 'smooth' });
                  }
                }}
                className={`flex-1 px-2 py-1 rounded text-xs transition-colors ${
                  isDark 
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
                title="Scroll down"
              >
                ↓
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Slide Thumbnails */}
      <div className="slide-thumbnails-container flex-1 overflow-y-scroll overflow-x-hidden p-2" style={{ maxHeight: 'calc(100vh - 140px)', minHeight: '400px' }}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            data-slide-index={index}
            onClick={() => {
              setCurrentSlide(index);
              scrollToSlide(index);
            }}
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
            role="button"
            aria-label={`Slide ${index + 1}: ${slide.title || slide.content}`}
            className={`slide-thumbnail mb-3 p-3 rounded-lg cursor-pointer border-2 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              currentSlide === index 
                ? isDark 
                  ? 'border-blue-400 bg-blue-900/30 shadow-lg scale-105' 
                  : 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                : isDark
                ? 'border-gray-600 hover:border-gray-500 bg-gray-700 hover:bg-gray-600'
                : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'
            }`}
          >
            {/* Slide Thumbnail */}
            <div 
              className={`aspect-video border rounded-lg mb-2 flex items-center justify-center text-xs overflow-hidden ${
                isDark ? 'bg-gray-600 border-gray-500 text-gray-200' : 'bg-white border-gray-200 text-gray-500'
              }`}
              style={{ 
                background: slide.background || (isDark ? '#4b5563' : '#ffffff'),
                minHeight: '60px'
              }}
            >
              <div className="text-center p-2">
                <div className="font-semibold text-xs truncate" style={{ color: slide.textColor || (isDark ? '#e5e7eb' : '#6b7280') }}>
                  {slide.title || `Slide ${index + 1}`}
                </div>
                <div className="mt-1 text-xs truncate opacity-75" style={{ color: slide.textColor || (isDark ? '#e5e7eb' : '#6b7280') }}>
                  {slide.content || 'Click to edit'}
                </div>
                {slide.elements && slide.elements.length > 0 && (
                  <div className="mt-1 flex justify-center space-x-1">
                    {slide.elements.slice(0, 3).map((element, i) => (
                      <div key={i} className={`w-1 h-1 rounded-full ${
                        element.type === 'text' ? 'bg-blue-400' :
                        element.type === 'chart' ? 'bg-green-400' :
                        'bg-gray-400'
                      }`}></div>
                    ))}
                    {slide.elements.length > 3 && (
                      <span className="text-xs opacity-50">+{slide.elements.length - 3}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            {/* Slide Info */}
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center space-x-2">
                <span className={`text-xs font-medium ${
                  currentSlide === index 
                    ? isDark ? 'text-blue-300' : 'text-blue-600'
                    : isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {index + 1}
                </span>
                <span className={`text-xs truncate max-w-20 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {slide.title || `Slide ${index + 1}`}
                </span>
              </div>
              {slides.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSlide(index);
                  }}
                  className={`p-1 rounded hover:bg-red-100 transition-colors ${
                    isDark 
                      ? 'text-red-400 hover:text-red-300 hover:bg-red-900/30' 
                      : 'text-red-500 hover:text-red-700'
                  }`}
                  title="Delete slide"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
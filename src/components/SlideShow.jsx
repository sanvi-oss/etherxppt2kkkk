import React, { useState, useEffect, useCallback } from 'react';

const SlideShow = ({ slides, startSlide = 0, onExit, isDark, autoAdvance = false, advanceDelay = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(startSlide);
  const [isPlaying, setIsPlaying] = useState(autoAdvance);

  const goToNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back to first slide
    }
  }, [currentIndex, slides.length]);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(slides.length - 1); // Loop to last slide
    }
  }, [currentIndex, slides.length]);

  const goToSlide = (index) => {
    if (index >= 0 && index < slides.length) {
      setCurrentIndex(index);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Auto-advance slides
  useEffect(() => {
    if (isPlaying && autoAdvance) {
      const timer = setTimeout(() => {
        goToNext();
      }, advanceDelay);

      return () => clearTimeout(timer);
    }
  }, [isPlaying, autoAdvance, advanceDelay, currentIndex, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          goToNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goToPrevious();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(slides.length - 1);
          break;
        case 'Escape':
          e.preventDefault();
          onExit();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious, slides.length, onExit]);

  const currentSlide = slides[currentIndex];

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Slide Content */}
      <div 
        className="relative w-full h-full flex items-center justify-center"
        style={{ 
          background: currentSlide?.background || '#ffffff',
          color: currentSlide?.textColor || '#000000'
        }}
      >
        {/* Title */}
        <div className="absolute top-20 left-20 right-20">
          <h1 className="text-6xl font-bold text-center mb-8" style={{ color: currentSlide?.textColor }}>
            {currentSlide?.content || 'Slide Content'}
          </h1>
        </div>

        {/* Elements */}
        <div className="absolute inset-20">
          {currentSlide?.elements?.map((element, index) => (
            <div
              key={element.id || index}
              className="absolute"
              style={{
                left: element.x,
                top: element.y,
                width: element.width,
                height: element.height
              }}
            >
              {element.type === 'text' && (
                <div
                  className={`${element.bold ? 'font-bold' : ''} ${element.italic ? 'italic' : ''} ${element.underline ? 'underline' : ''}`}
                  style={{
                    fontSize: element.fontSize,
                    fontFamily: element.fontFamily,
                    color: element.color
                  }}
                >
                  {element.content}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Slide Number */}
        <div className="absolute bottom-8 right-8 text-2xl opacity-50">
          {currentIndex + 1} / {slides.length}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3">
        {/* Previous Button */}
        <button
          onClick={goToPrevious}
          className="text-white hover:text-blue-400 transition-colors p-2"
          title="Previous (←)"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Play/Pause Button */}
        {autoAdvance && (
          <button
            onClick={togglePlay}
            className="text-white hover:text-blue-400 transition-colors p-2"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        )}

        {/* Slide Counter */}
        <div className="text-white text-sm px-3 py-1 bg-white/10 rounded-full">
          {currentIndex + 1} / {slides.length}
        </div>

        {/* Next Button */}
        <button
          onClick={goToNext}
          className="text-white hover:text-blue-400 transition-colors p-2"
          title="Next (→)"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Exit Button */}
        <button
          onClick={onExit}
          className="text-white hover:text-red-400 transition-colors p-2 ml-4"
          title="Exit (Esc)"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Slide Thumbnails (Optional) */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 space-y-2 max-h-96 overflow-y-auto">
        {slides.map((slide, index) => (
          <button
            key={slide.id || index}
            onClick={() => goToSlide(index)}
            className={`block w-24 h-16 rounded border-2 transition-all ${
              index === currentIndex
                ? 'border-blue-500 scale-110'
                : 'border-white/30 hover:border-white/60'
            }`}
            style={{
              background: slide.background || '#ffffff',
              backgroundSize: 'cover'
            }}
            title={`Go to slide ${index + 1}`}
          >
            <div className="text-xs text-center text-white bg-black/50 rounded">
              {index + 1}
            </div>
          </button>
        ))}
      </div>

      {/* Instructions */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
        Use ← → or Space to navigate • Press Esc to exit
      </div>
    </div>
  );
};

export default SlideShow;
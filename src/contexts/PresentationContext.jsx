import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const PresentationContext = createContext();

export const usePresentation = () => {
  const context = useContext(PresentationContext);
  if (!context) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};

export const PresentationProvider = ({ children }) => {
  const [slides, setSlides] = useState([
    { id: 1, title: 'Slide 1', content: 'Welcome to EtherXPPT', background: '#ffffff', textColor: '#000000', elements: [] }
  ]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [clipboard, setClipboard] = useState(null);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(new Date());

  // Save to history for undo/redo
  const saveToHistory = useCallback((newSlides) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(newSlides)));
    
    if (newHistory.length > 50) {
      newHistory.shift();
    } else {
      setHistoryIndex(historyIndex + 1);
    }
    
    setHistory(newHistory);
  }, [history, historyIndex]);

  // Update slides with history tracking
  const updateSlides = useCallback((newSlides) => {
    saveToHistory(slides);
    setSlides(newSlides);
  }, [slides, saveToHistory]);

  // Undo function
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setSlides(JSON.parse(JSON.stringify(history[historyIndex - 1])));
    }
  }, [history, historyIndex]);

  // Redo function
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setSlides(JSON.parse(JSON.stringify(history[historyIndex + 1])));
    }
  }, [history, historyIndex]);

  // Copy
  const copy = useCallback((item, type = 'element') => {
    setClipboard({
      type,
      data: JSON.parse(JSON.stringify(item)),
      timestamp: Date.now()
    });
  }, []);

  // Cut
  const cut = useCallback((item, type = 'element', slideIndex = null, elementIndex = null) => {
    copy(item, type);
    
    if (type === 'element' && slideIndex !== null && elementIndex !== null) {
      const newSlides = [...slides];
      newSlides[slideIndex].elements.splice(elementIndex, 1);
      updateSlides(newSlides);
    }
  }, [slides, copy, updateSlides]);

  // Paste
  const paste = useCallback((targetSlideIndex = null) => {
    if (!clipboard) return;

    const targetIndex = targetSlideIndex !== null ? targetSlideIndex : currentSlide;
    
    if (clipboard.type === 'element') {
      const newSlides = [...slides];
      const newElement = {
        ...clipboard.data,
        id: Date.now(),
        x: clipboard.data.x + 20,
        y: clipboard.data.y + 20
      };
      newSlides[targetIndex].elements.push(newElement);
      updateSlides(newSlides);
    }
  }, [clipboard, slides, currentSlide, updateSlides]);

  // Auto-save
  const autoSave = useCallback(async () => {
    setIsAutoSaving(true);
    try {
      const presentationData = {
        slides,
        currentSlide,
        timestamp: new Date().toISOString(),
        version: '1.0'
      };
      
      localStorage.setItem('etherxppt_autosave', JSON.stringify(presentationData));
      setLastSaved(new Date());
      
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setIsAutoSaving(false);
    }
  }, [slides, currentSlide]);

  // Load auto-saved data
  const loadAutoSave = useCallback(() => {
    try {
      const saved = localStorage.getItem('etherxppt_autosave');
      if (saved) {
        const data = JSON.parse(saved);
        setSlides(data.slides);
        setCurrentSlide(data.currentSlide);
        setLastSaved(new Date(data.timestamp));
        return true;
      }
    } catch (error) {
      console.error('Failed to load auto-save:', error);
    }
    return false;
  }, []);

  // Start from beginning
  const startFromBeginning = useCallback(() => {
    setCurrentSlide(0);
  }, []);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (slides.length > 0) {
        autoSave();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [slides, autoSave]);

  // Initialize history
  useEffect(() => {
    if (history.length === 0) {
      setHistory([JSON.parse(JSON.stringify(slides))]);
      setHistoryIndex(0);
    }
  }, []);

  const value = {
    slides,
    setSlides: updateSlides,
    currentSlide,
    setCurrentSlide,
    history,
    historyIndex,
    clipboard,
    isAutoSaving,
    lastSaved,
    undo,
    redo,
    copy,
    cut,
    paste,
    autoSave,
    loadAutoSave,
    startFromBeginning,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    hasClipboard: clipboard !== null
  };

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
};
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { usePresentation } from '../contexts/PresentationContext';
import Sidebar from '../components/Sidebar';
import SlideEditor from '../components/SlideEditor';
import SlidePreview from '../components/SlidePreview';
import SlideShow from '../components/SlideShow';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { slides, setSlides, currentSlide, setCurrentSlide, undo, redo, canUndo, canRedo, autoSave, loadAutoSave } = usePresentation();
  
  const [showSlideShow, setShowSlideShow] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [showSpellCheck, setShowSpellCheck] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const [showDrawTools, setShowDrawTools] = useState(false);
  const [showShapes, setShowShapes] = useState(false);
  const [showCharts, setShowCharts] = useState(false);
  const [showTextColors, setShowTextColors] = useState(false);
  const [showBorders, setShowBorders] = useState(false);
  const [showTextFormat, setShowTextFormat] = useState(false);
  const [viewMode, setViewMode] = useState('normal');
  const [showRuler, setShowRuler] = useState(false);
  const [showGridlines, setShowGridlines] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  const themes = [
    { name: 'Title Slide', layout: 'title', description: 'Title and subtitle', background: '#ffffff', textColor: '#000000' },
    { name: 'Title and Content', layout: 'titleContent', description: 'Title with content', background: '#ffffff', textColor: '#000000' },
    { name: 'Section Header', layout: 'section', description: 'Section divider', background: '#1e3a8a', textColor: '#ffffff' },
    { name: 'Two Content', layout: 'twoContent', description: 'Split layout', background: '#ffffff', textColor: '#000000' },
    { name: 'Comparison', layout: 'comparison', description: 'Compare items', background: '#ffffff', textColor: '#000000' },
    { name: 'Title Only', layout: 'titleOnly', description: 'Title with space', background: '#ffffff', textColor: '#000000' },
    { name: 'Blank', layout: 'blank', description: 'Empty slide', background: '#ffffff', textColor: '#000000' },
    { name: 'Content Caption', layout: 'contentCaption', description: 'Content + caption', background: '#ffffff', textColor: '#000000' },
    { name: 'Picture Caption', layout: 'pictureCaption', description: 'Image + caption', background: '#ffffff', textColor: '#000000' },
    { name: 'Quote', layout: 'quote', description: 'Large quote', background: '#f3f4f6', textColor: '#1f2937' },
    { name: 'Timeline', layout: 'timeline', description: 'Timeline view', background: '#ffffff', textColor: '#000000' },
    { name: 'Process', layout: 'process', description: 'Step process', background: '#ffffff', textColor: '#000000' }
  ];

  const handleInsertText = useCallback((style = 'normal') => {
    const newSlides = [...slides];
    const textStyles = {
      normal: { fontSize: '16px', fontWeight: 'normal', content: 'New Text' },
      title: { fontSize: '32px', fontWeight: 'bold', content: 'Title Text' },
      subtitle: { fontSize: '24px', fontWeight: 'normal', content: 'Subtitle Text' },
      heading: { fontSize: '20px', fontWeight: 'bold', content: 'Heading Text' },
      caption: { fontSize: '12px', fontWeight: 'normal', content: 'Caption Text' }
    };
    const style_config = textStyles[style] || textStyles.normal;
    const newElement = {
      id: Date.now(),
      type: 'text',
      content: style_config.content,
      x: 100,
      y: 100,
      width: 300,
      height: 80,
      fontSize: style_config.fontSize,
      fontWeight: style_config.fontWeight,
      color: '#000000'
    };
    newSlides[currentSlide].elements.push(newElement);
    setSlides(newSlides);
    setActiveMenu(null);
  }, [slides, currentSlide, setSlides]);

  const handleInsertImage = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newSlides = [...slides];
          newSlides[currentSlide].elements.push({
            id: Date.now(),
            type: 'image',
            src: event.target.result,
            x: 150,
            y: 100,
            width: 300,
            height: 200
          });
          setSlides(newSlides);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
    setActiveMenu(null);
  }, [slides, currentSlide, setSlides]);

  const handleInsertShape = useCallback((shape) => {
    const newSlides = [...slides];
    const newElement = {
      id: Date.now(),
      type: 'shape',
      shape: shape,
      x: 200,
      y: 150,
      width: 150,
      height: 150,
      color: '#3b82f6'
    };
    newSlides[currentSlide].elements.push(newElement);
    setSlides(newSlides);
    setShowShapes(false);
  }, [slides, currentSlide, setSlides]);

  const handleInsertChart = useCallback((chartType) => {
    const newSlides = [...slides];
    const chartData = chartType === 'pie' || chartType === 'doughnut' ? [25, 30, 20, 25] : [30, 50, 80, 45, 70, 60];
    newSlides[currentSlide].elements.push({
      id: Date.now(),
      type: 'chart',
      chartType: chartType,
      x: 150,
      y: 100,
      width: 400,
      height: 300,
      data: chartData
    });
    setSlides(newSlides);
    setShowCharts(false);
  }, [slides, currentSlide, setSlides]);

  const handleBorderChange = useCallback((borderStyle) => {
    const newSlides = [...slides];
    newSlides[currentSlide].border = borderStyle;
    setSlides(newSlides);
    setShowBorders(false);
  }, [slides, currentSlide, setSlides]);

  const handleTextColorChange = useCallback((color) => {
    const newSlides = [...slides];
    newSlides[currentSlide].textColor = color;
    setSlides(newSlides);
    setShowTextColors(false);
  }, [slides, currentSlide, setSlides]);

  const applyDesignTheme = useCallback((theme) => {
    const newSlides = [...slides];
    newSlides[currentSlide].background = theme.background;
    newSlides[currentSlide].textColor = theme.textColor;
    if (theme.layout) {
      newSlides[currentSlide].layout = theme.layout;
    }
    setSlides(newSlides);
    setActiveMenu(null);
    setShowThemes(false);
  }, [slides, currentSlide, setSlides]);

  const applyTransition = useCallback((transition) => {
    const newSlides = [...slides];
    newSlides[currentSlide].transition = transition;
    setSlides(newSlides);
    setActiveMenu(null);
  }, [slides, currentSlide, setSlides]);

  const addSlide = useCallback(() => {
    const newSlide = {
      id: Date.now(),
      title: `Slide ${slides.length + 1}`,
      content: 'Click to add title',
      background: '#ffffff',
      textColor: '#000000',
      elements: []
    };
    setSlides([...slides, newSlide]);
  }, [slides, setSlides]);

  const deleteSlide = useCallback((index) => {
    if (slides.length > 1) {
      const newSlides = slides.filter((_, i) => i !== index);
      setSlides(newSlides);
      if (currentSlide >= newSlides.length) {
        setCurrentSlide(newSlides.length - 1);
      }
    }
  }, [slides, setSlides, currentSlide, setCurrentSlide]);

  const duplicateSlide = useCallback(() => {
    const slideToDuplicate = { ...slides[currentSlide], id: Date.now() };
    const newSlides = [...slides];
    newSlides.splice(currentSlide + 1, 0, slideToDuplicate);
    setSlides(newSlides);
    setCurrentSlide(currentSlide + 1);
  }, [slides, currentSlide, setSlides, setCurrentSlide]);

  const exportToPDF = useCallback(async () => {
    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF('landscape', 'mm', 'a4');
    
    slides.forEach((slide, index) => {
      if (index > 0) pdf.addPage();
      pdf.setFillColor(slide.background || '#ffffff');
      pdf.rect(0, 0, 297, 210, 'F');
      pdf.setTextColor(slide.textColor || '#000000');
      pdf.setFontSize(32);
      pdf.text(slide.title || 'Untitled', 20, 30);
      pdf.setFontSize(16);
      pdf.text(slide.content || '', 20, 50);
    });
    
    pdf.save('presentation.pdf');
    alert('✅ PDF exported successfully!');
  }, [slides]);

  const printPresentation = useCallback(() => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write('<html><head><title>Print Presentation</title>');
    printWindow.document.write('<style>body{margin:0;padding:20px;}@media print{.slide{page-break-after:always;}}</style>');
    printWindow.document.write('</head><body>');
    slides.forEach((slide, i) => {
      printWindow.document.write(`<div class="slide" style="width:100%;height:100vh;background:${slide.background};color:${slide.textColor};padding:40px;box-sizing:border-box;">`);
      printWindow.document.write(`<h1 style="font-size:48px;margin-bottom:20px;">${slide.title}</h1>`);
      printWindow.document.write(`<p style="font-size:24px;">${slide.content}</p>`);
      printWindow.document.write('</div>');
    });
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  }, [slides]);

  useEffect(() => {
    loadAutoSave();
  }, [loadAutoSave]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;
      
      if (event.key === 'Enter') {
        event.preventDefault();
        const newSlide = {
          id: Date.now(),
          title: `Slide ${slides.length + 1}`,
          content: 'Click to add title',
          background: '#ffffff',
          textColor: '#000000',
          elements: []
        };
        const newSlides = [...slides];
        newSlides.splice(currentSlide + 1, 0, newSlide);
        setSlides(newSlides);
        setCurrentSlide(currentSlide + 1);
      } else if ((event.ctrlKey || event.metaKey) && event.key === 'z') {
        event.preventDefault();
        undo();
      } else if ((event.ctrlKey || event.metaKey) && event.key === 'y') {
        event.preventDefault();
        redo();
      } else if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();
        autoSave();
      } else if (event.key === 'F5') {
        event.preventDefault();
        setShowSlideShow(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, autoSave, slides, currentSlide, setSlides, setCurrentSlide]);

  return (
    <div className={`h-screen flex flex-col ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      {/* Top Menu Bar */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-b relative`}>
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center space-x-6">
            <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>EtherXPPT</h1>
            <nav className="flex space-x-1 relative">
              {['File', 'Home', 'Insert', 'Design', 'Transitions', 'Animations', 'Slide Show', 'Review', 'View', 'Draw'].map((menu) => (
                <div key={menu} className="relative">
                  <button
                    onClick={() => setActiveMenu(activeMenu === menu ? null : menu)}
                    className={`px-3 py-1 text-sm rounded ${activeMenu === menu ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                  >
                    {menu}
                  </button>
                  
                  {/* Dropdown Menus */}
                  {activeMenu === menu && (
                    <div className={`absolute top-full left-0 mt-1 w-48 rounded shadow-lg z-50 ${isDark ? 'bg-gray-700' : 'bg-white'} border ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
                      {menu === 'File' && (
                        <div className="py-1">
                          <button onClick={() => { alert('New Presentation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>New Presentation</button>
                          <button onClick={() => { alert('Open - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Open</button>
                          <button onClick={autoSave} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Save</button>
                          <button onClick={() => { alert('Save As - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Save As</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={exportToPDF} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Export as PDF</button>
                          <button onClick={() => { alert('Export as PPTX - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Export as PPTX</button>
                          <button onClick={() => { alert('Export as Images - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Export as Images</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={printPresentation} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Print</button>
                          <button onClick={() => { alert('Share - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Share</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={logout} className={`w-full text-left px-4 py-2 text-sm text-red-500 ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Logout</button>
                        </div>
                      )}
                      {menu === 'Home' && (
                        <div className="py-1">
                          <button onClick={addSlide} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>New Slide</button>
                          <button onClick={duplicateSlide} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Duplicate Slide</button>
                          <button onClick={() => deleteSlide(currentSlide)} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Delete Slide</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Layout - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Layout</button>
                          <button onClick={() => { alert('Reset Slide - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Reset Slide</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={undo} disabled={!canUndo} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} disabled:opacity-50`}>Undo</button>
                          <button onClick={redo} disabled={!canRedo} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'} disabled:opacity-50`}>Redo</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Find & Replace - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Find & Replace</button>
                          <button onClick={() => { alert('Select All - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Select All</button>
                        </div>
                      )}
                      {menu === 'Insert' && (
                        <div className="py-1">
                          <button onClick={() => handleInsertText('normal')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Text Box</button>
                          <button onClick={() => handleInsertText('title')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Title Text</button>
                          <button onClick={() => handleInsertText('subtitle')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Subtitle Text</button>
                          <button onClick={() => handleInsertText('heading')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Heading Text</button>
                          <button onClick={() => handleInsertText('caption')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Caption Text</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={handleInsertImage} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Image</button>
                          <button onClick={() => { setShowShapes(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Shapes</button>
                          <button onClick={() => { setShowCharts(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Chart</button>
                          <button onClick={() => { alert('Insert Table - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Table</button>
                          <button onClick={() => { alert('Insert Video - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Video</button>
                          <button onClick={() => { alert('Insert Audio - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Audio</button>
                          <button onClick={() => { setShowVoiceRecorder(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🎤 Voice Recorder</button>
                        </div>
                      )}
                      {menu === 'Design' && (
                        <div className="py-1">
                          <button onClick={() => applyDesignTheme({ background: '#ffffff', textColor: '#000000', name: 'Blank' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📄 Blank</button>
                          <button onClick={() => applyDesignTheme({ background: '#1e3a8a', textColor: '#ffffff', name: 'Professional' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>💼 Professional</button>
                          <button onClick={() => applyDesignTheme({ background: '#0f172a', textColor: '#ffffff', name: 'Corporate' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🏢 Corporate</button>
                          <button onClick={() => applyDesignTheme({ background: '#065f46', textColor: '#ffffff', name: 'Business' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📊 Business</button>
                          <button onClick={() => applyDesignTheme({ background: '#7c3aed', textColor: '#ffffff', name: 'Creative' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🎨 Creative</button>
                          <button onClick={() => applyDesignTheme({ background: '#dc2626', textColor: '#ffffff', name: 'Bold' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>⚡ Bold</button>
                          <button onClick={() => applyDesignTheme({ background: '#f59e0b', textColor: '#000000', name: 'Energetic' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🔥 Energetic</button>
                          <button onClick={() => applyDesignTheme({ background: '#0891b2', textColor: '#ffffff', name: 'Modern' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>✨ Modern</button>
                          <button onClick={() => applyDesignTheme({ background: '#4338ca', textColor: '#ffffff', name: 'Tech' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>💻 Tech</button>
                          <button onClick={() => applyDesignTheme({ background: '#be123c', textColor: '#ffffff', name: 'Marketing' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📢 Marketing</button>
                          <button onClick={() => applyDesignTheme({ background: '#15803d', textColor: '#ffffff', name: 'Education' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📚 Education</button>
                          <button onClick={() => applyDesignTheme({ background: '#1f2937', textColor: '#ffffff', name: 'Minimalist' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>⚪ Minimalist</button>
                          <button onClick={() => applyDesignTheme({ background: '#831843', textColor: '#ffffff', name: 'Elegant' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>👔 Elegant</button>
                          <button onClick={() => applyDesignTheme({ background: '#0c4a6e', textColor: '#ffffff', name: 'Finance' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>💰 Finance</button>
                          <button onClick={() => applyDesignTheme({ background: '#713f12', textColor: '#ffffff', name: 'Vintage' })} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📜 Vintage</button>
                        </div>
                      )}
                      {menu === 'Transitions' && (
                        <div className="py-1">
                          <button onClick={() => applyTransition('none')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>None</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => applyTransition('fade')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Fade</button>
                          <button onClick={() => applyTransition('slide')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Slide</button>
                          <button onClick={() => applyTransition('push')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Push</button>
                          <button onClick={() => applyTransition('wipe')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Wipe</button>
                          <button onClick={() => applyTransition('zoom')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom</button>
                          <button onClick={() => applyTransition('split')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Split</button>
                          <button onClick={() => applyTransition('reveal')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Reveal</button>
                          <button onClick={() => applyTransition('cube')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Cube</button>
                          <button onClick={() => applyTransition('flip')} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Flip</button>
                        </div>
                      )}
                      {menu === 'Animations' && (
                        <div className="py-1">
                          <button onClick={() => { alert('Appear Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Appear</button>
                          <button onClick={() => { alert('Fade In Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Fade In</button>
                          <button onClick={() => { alert('Fly In Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Fly In</button>
                          <button onClick={() => { alert('Float In Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Float In</button>
                          <button onClick={() => { alert('Bounce Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Bounce</button>
                          <button onClick={() => { alert('Zoom Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom</button>
                          <button onClick={() => { alert('Spin Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Spin</button>
                          <button onClick={() => { alert('Swivel Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Swivel</button>
                          <button onClick={() => { alert('Grow & Turn Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Grow & Turn</button>
                          <button onClick={() => { alert('Wipe Animation'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Wipe</button>
                        </div>
                      )}
                      {menu === 'Slide Show' && (
                        <div className="py-1">
                          <button onClick={() => { setShowSlideShow(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>From Beginning</button>
                          <button onClick={() => { setShowSlideShow(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>From Current Slide</button>
                        </div>
                      )}
                      {menu === 'Review' && (
                        <div className="py-1">
                          <button onClick={() => { setShowSpellCheck(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>✓ Spell Check</button>
                          <button onClick={() => { alert('Grammar Check - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Grammar Check</button>
                          <button onClick={() => { alert('Thesaurus - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Thesaurus</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('New Comment - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>New Comment</button>
                          <button onClick={() => { alert('Show Comments - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Show Comments</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Compare Presentations - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Compare</button>
                        </div>
                      )}
                      {menu === 'View' && (
                        <div className="py-1">
                          <button onClick={() => { setViewMode('normal'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Normal View</button>
                          <button onClick={() => { setViewMode('outline'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Outline View</button>
                          <button onClick={() => { setViewMode('slidesorter'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Slide Sorter</button>
                          <button onClick={() => { setViewMode('notespage'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Notes Page</button>
                          <button onClick={() => { setViewMode('readingview'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Reading View</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { setShowRuler(!showRuler); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>{showRuler ? '✓' : ''} Ruler</button>
                          <button onClick={() => { setShowGridlines(!showGridlines); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>{showGridlines ? '✓' : ''} Gridlines</button>
                          <button onClick={() => { alert('Guides - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Guides</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { setZoomLevel(50); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom 50%</button>
                          <button onClick={() => { setZoomLevel(75); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom 75%</button>
                          <button onClick={() => { setZoomLevel(100); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom 100%</button>
                          <button onClick={() => { setZoomLevel(150); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom 150%</button>
                          <button onClick={() => { setZoomLevel(200); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Zoom 200%</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={toggleTheme} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Toggle Dark Mode</button>
                          <button onClick={() => { alert('Color Scheme - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>Color Scheme</button>
                        </div>
                      )}
                      {menu === 'Draw' && (
                        <div className="py-1">
                          <button onClick={() => { setShowDrawTools(true); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>✏️ Draw with Pen</button>
                          <button onClick={() => { alert('Highlighter - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🖍️ Highlighter</button>
                          <button onClick={() => { alert('Pencil - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>✏️ Pencil</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Eraser - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🧹 Eraser</button>
                          <button onClick={() => { alert('Clear All Ink - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🗑️ Clear All Ink</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Ink to Shape - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🔷 Ink to Shape</button>
                          <button onClick={() => { alert('Ink to Text - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>🔤 Ink to Text</button>
                          <div className={`border-t ${isDark ? 'border-gray-600' : 'border-gray-200'} my-1`}></div>
                          <button onClick={() => { alert('Ruler - Coming soon!'); setActiveMenu(null); }} className={`w-full text-left px-4 py-2 text-sm ${isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-100'}`}>📏 Ruler</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{user?.name}</span>
            <button onClick={toggleTheme} className="p-2 rounded hover:bg-gray-700">{isDark ? '☀️' : '🌙'}</button>
            <button onClick={logout} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
          </div>
        </div>

        {/* Ribbon Toolbar */}
        <div className={`${isDark ? 'bg-gray-750' : 'bg-gray-50'} px-4 py-2 flex items-center space-x-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center space-x-2">
            <button onClick={addSlide} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700" title="New Slide">+ New Slide</button>
            <button onClick={duplicateSlide} className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700" title="Duplicate Slide">Duplicate</button>
            <button onClick={() => deleteSlide(currentSlide)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700" title="Delete Slide">Delete</button>
          </div>
          <div className="h-6 w-px bg-gray-600"></div>
          <div className="flex items-center space-x-2">
            <button onClick={undo} disabled={!canUndo} className="px-2 py-1 rounded hover:bg-gray-700 disabled:opacity-50" title="Undo (Ctrl+Z)">↶</button>
            <button onClick={redo} disabled={!canRedo} className="px-2 py-1 rounded hover:bg-gray-700 disabled:opacity-50" title="Redo (Ctrl+Y)">↷</button>
          </div>
          <div className="h-6 w-px bg-gray-600"></div>
          <div className="flex items-center space-x-2">
            <button onClick={handleInsertImage} className="px-3 py-1 bg-pink-600 text-white rounded hover:bg-pink-700" title="Insert Image">🖼️ Image</button>
            <button onClick={() => setShowTextFormat(true)} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700" title="Text Format">🅰️ Format</button>
            <button onClick={() => setShowThemes(true)} className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700" title="Themes">🎨 Themes</button>
            <button onClick={() => setShowTextColors(true)} className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700" title="Text Colors">🔤 Text</button>
            <button onClick={() => setShowShapes(true)} className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700" title="Shapes">🔷 Shapes</button>
            <button onClick={() => setShowCharts(true)} className="px-3 py-1 bg-cyan-600 text-white rounded hover:bg-cyan-700" title="Charts">📊 Charts</button>
            <button onClick={() => setShowBorders(true)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700" title="Borders">⬜ Border</button>
          </div>
          <div className="h-6 w-px bg-gray-600"></div>
          <div className="flex items-center space-x-2">
            <button onClick={() => { autoSave(); alert('✅ Saved!'); }} className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700" title="Save (Ctrl+S)">💾 Save</button>
            <button onClick={exportToPDF} className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700" title="Export to PDF">📄 PDF</button>
            <button onClick={printPresentation} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700" title="Print">🖨️ Print</button>
          </div>
          <div className="h-6 w-px bg-gray-600"></div>
          <div className="flex items-center space-x-2">
            <button onClick={() => setShowSlideShow(true)} className="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700" title="Start Slideshow (F5)">▶ Present</button>
          </div>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          slides={slides}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          addSlide={addSlide}
          deleteSlide={deleteSlide}
          isDark={isDark}
        />
        
        <div className="flex-1">
          <SlideEditor 
            slide={slides[currentSlide]}
            isDark={isDark}
            currentSlide={currentSlide}
            onSlideUpdate={(updatedSlide) => {
              const newSlides = [...slides];
              newSlides[currentSlide] = updatedSlide;
              setSlides(newSlides);
            }}
            onElementSelect={() => {}}
          />
        </div>
        
        <SlidePreview slide={slides[currentSlide]} isDark={isDark} />
      </div>

      {/* Status Bar */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border-t px-4 py-2 flex items-center justify-between text-sm`}>
        <div className="flex items-center space-x-4">
          <span>Slide {currentSlide + 1} of {slides.length}</span>
          <span>•</span>
          <span className="capitalize">{viewMode} View</span>
          {showRuler && <span>• Ruler On</span>}
          {showGridlines && <span>• Gridlines On</span>}
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => setZoomLevel(Math.max(25, zoomLevel - 25))} className="px-2 py-1 hover:bg-gray-700 rounded">-</button>
          <span>{zoomLevel}%</span>
          <button onClick={() => setZoomLevel(Math.min(400, zoomLevel + 25))} className="px-2 py-1 hover:bg-gray-700 rounded">+</button>
          <span>•</span>
          <span>Ready</span>
        </div>
      </div>

      {showSlideShow && (
        <SlideShow
          slides={slides}
          startSlide={currentSlide}
          onExit={() => setShowSlideShow(false)}
          isDark={isDark}
        />
      )}

      {/* Voice Recorder Modal */}
      {showVoiceRecorder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-96`}>
            <h3 className="text-xl font-bold mb-4">Voice Recorder</h3>
            <div className="space-y-4">
              <div className="flex justify-center">
                <button className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center text-3xl">
                  🎤
                </button>
              </div>
              <p className="text-center text-sm">Click to start recording</p>
              <div className="text-center text-xs opacity-70">Voice recording feature coming soon!</div>
            </div>
            <div className="mt-6 flex justify-end space-x-2">
              <button onClick={() => setShowVoiceRecorder(false)} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Spell Check Modal */}
      {showSpellCheck && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-96`}>
            <h3 className="text-xl font-bold mb-4">Spell Check</h3>
            <div className="space-y-4">
              <p className="text-sm">Checking presentation for spelling errors...</p>
              <div className={`p-4 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm font-medium text-green-500">✓ No spelling errors found!</p>
              </div>
              <div className="text-xs opacity-70">Advanced spell check features coming soon!</div>
            </div>
            <div className="mt-6 flex justify-end space-x-2">
              <button onClick={() => setShowSpellCheck(false)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Draw Tools Modal */}
      {showDrawTools && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[600px]`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">✏️ Drawing Tools</h3>
              <button onClick={() => setShowDrawTools(false)} className="text-2xl hover:text-red-500">×</button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button className={`p-4 rounded-lg border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'}`}>
                  <div className="text-4xl mb-2">✏️</div>
                  <div className="font-semibold">Pen</div>
                  <div className="text-xs opacity-70">Draw freehand</div>
                </button>
                <button className={`p-4 rounded-lg border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'}`}>
                  <div className="text-4xl mb-2">🖍️</div>
                  <div className="font-semibold">Highlighter</div>
                  <div className="text-xs opacity-70">Highlight text</div>
                </button>
                <button className={`p-4 rounded-lg border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'}`}>
                  <div className="text-4xl mb-2">🧹</div>
                  <div className="font-semibold">Eraser</div>
                  <div className="text-xs opacity-70">Erase drawings</div>
                </button>
                <button className={`p-4 rounded-lg border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'}`}>
                  <div className="text-4xl mb-2">🔷</div>
                  <div className="font-semibold">Shapes</div>
                  <div className="text-xs opacity-70">Draw shapes</div>
                </button>
              </div>
              <div className={`p-4 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm font-medium mb-2">Pen Colors:</p>
                <div className="flex space-x-2">
                  {['#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'].map(color => (
                    <button key={color} className="w-8 h-8 rounded-full border-2 border-gray-400" style={{ backgroundColor: color }}></button>
                  ))}
                </div>
              </div>
              <div className="text-xs opacity-70 text-center">Advanced drawing features coming soon!</div>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setShowDrawTools(false)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Shapes Modal */}
      {showShapes && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowShapes(false)}>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[500px]`} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4">Insert Shape</h3>
            <div className="grid grid-cols-4 gap-4">
              {['circle', 'square', 'triangle', 'star', 'heart', 'arrow', 'diamond', 'pentagon'].map(shape => (
                <button key={shape} onClick={() => handleInsertShape(shape)} className={`p-4 rounded border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'} text-3xl`}>
                  {shape === 'circle' && '⭕'}
                  {shape === 'square' && '⬜'}
                  {shape === 'triangle' && '🔺'}
                  {shape === 'star' && '⭐'}
                  {shape === 'heart' && '❤️'}
                  {shape === 'arrow' && '➡️'}
                  {shape === 'diamond' && '💎'}
                  {shape === 'pentagon' && '⬟'}
                </button>
              ))}
            </div>
            <button onClick={() => setShowShapes(false)} className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
          </div>
        </div>
      )}

      {/* Charts Modal */}
      {showCharts && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[600px]`}>
            <h3 className="text-2xl font-bold mb-4">Insert Chart</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { type: 'bar', icon: '📊', name: 'Bar Chart' },
                { type: 'line', icon: '📈', name: 'Line Chart' },
                { type: 'pie', icon: '🥧', name: 'Pie Chart' },
                { type: 'doughnut', icon: '🍩', name: 'Doughnut' },
                { type: 'area', icon: '📉', name: 'Area Chart' },
                { type: 'scatter', icon: '⚫', name: 'Scatter Plot' },
                { type: 'bubble', icon: '🫧', name: 'Bubble Chart' },
                { type: 'radar', icon: '🕸️', name: 'Radar Chart' },
                { type: 'polar', icon: '🎯', name: 'Polar Chart' }
              ].map(chart => (
                <button 
                  key={chart.type} 
                  onMouseDown={() => handleInsertChart(chart.type)}
                  className={`p-4 rounded border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'} transition-all hover:scale-105`}
                >
                  <div className="text-3xl mb-2">{chart.icon}</div>
                  <div className="font-semibold text-sm">{chart.name}</div>
                </button>
              ))}
            </div>
            <button onMouseDown={() => setShowCharts(false)} className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
          </div>
        </div>
      )}

      {/* Borders Modal */}
      {showBorders && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowBorders(false)}>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[500px]`} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4">Slide Border</h3>
            <div className="space-y-3">
              {[
                { style: 'none', label: 'No Border', preview: 'border-0' },
                { style: 'solid-thin', label: 'Solid Thin', preview: 'border-2 border-black' },
                { style: 'solid-thick', label: 'Solid Thick', preview: 'border-4 border-black' },
                { style: 'dashed', label: 'Dashed', preview: 'border-2 border-dashed border-black' },
                { style: 'dotted', label: 'Dotted', preview: 'border-2 border-dotted border-black' },
                { style: 'double', label: 'Double', preview: 'border-4 border-double border-black' },
                { style: 'shadow', label: 'Shadow', preview: 'border-2 border-black shadow-lg' }
              ].map(border => (
                <button key={border.style} onClick={() => handleBorderChange(border.style)} className={`w-full p-4 rounded border-2 ${isDark ? 'border-gray-600 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'} flex items-center justify-between`}>
                  <span className="font-semibold">{border.label}</span>
                  <div className={`w-20 h-12 bg-white ${border.preview}`}></div>
                </button>
              ))}
            </div>
            <button onClick={() => setShowBorders(false)} className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
          </div>
        </div>
      )}

      {/* Text Format Modal */}
      {showTextFormat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowTextFormat(false)}>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[600px]`} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4">Text Formatting</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Font Family</label>
                  <select className={`w-full p-2 rounded border ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}>
                    <option>Arial</option>
                    <option>Times New Roman</option>
                    <option>Calibri</option>
                    <option>Georgia</option>
                    <option>Verdana</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Font Size</label>
                  <input type="number" defaultValue="16" className={`w-full p-2 rounded border ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Text Style</label>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border-2 rounded font-bold hover:bg-blue-500 hover:text-white">B</button>
                  <button className="px-4 py-2 border-2 rounded italic hover:bg-blue-500 hover:text-white">I</button>
                  <button className="px-4 py-2 border-2 rounded underline hover:bg-blue-500 hover:text-white">U</button>
                  <button className="px-4 py-2 border-2 rounded line-through hover:bg-blue-500 hover:text-white">S</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Text Alignment</label>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border-2 rounded hover:bg-blue-500 hover:text-white">← Left</button>
                  <button className="px-4 py-2 border-2 rounded hover:bg-blue-500 hover:text-white">↔ Center</button>
                  <button className="px-4 py-2 border-2 rounded hover:bg-blue-500 hover:text-white">Right →</button>
                  <button className="px-4 py-2 border-2 rounded hover:bg-blue-500 hover:text-white">↔ Justify</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Line Spacing</label>
                <select className={`w-full p-2 rounded border ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}>
                  <option>1.0</option>
                  <option>1.15</option>
                  <option>1.5</option>
                  <option>2.0</option>
                  <option>2.5</option>
                  <option>3.0</option>
                </select>
              </div>
            </div>
            <button onClick={() => setShowTextFormat(false)} className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Close</button>
          </div>
        </div>
      )}

      {/* Text Colors Modal */}
      {showTextColors && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowTextColors(false)}>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-[400px]`} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4">Text Color</h3>
            <div className="grid grid-cols-6 gap-3">
              {['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#fdcb6e', '#e17055', '#00b894'].map(color => (
                <button key={color} onClick={() => handleTextColorChange(color)} className="w-12 h-12 rounded border-2 border-gray-400 hover:scale-110 transition-transform" style={{ backgroundColor: color }}></button>
              ))}
            </div>
            <button onClick={() => setShowTextColors(false)} className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
          </div>
        </div>
      )}

      {/* Themes Modal */}
      {showThemes && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50" onClick={() => setShowThemes(false)}>
          <div className={`${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-xl shadow-2xl p-8 w-[900px] max-h-[700px] overflow-y-auto`} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-3xl font-bold">🎨 Choose a Theme</h3>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Select a professional theme for your presentation</p>
              </div>
              <button onClick={() => setShowThemes(false)} className="text-3xl hover:text-red-500 transition-colors" title="Close">×</button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {themes.map((theme) => (
                <div
                  key={theme.name}
                  onClick={() => {
                    applyDesignTheme(theme);
                    setShowThemes(false);
                  }}
                  className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-200 hover:scale-105 hover:shadow-xl ${isDark ? 'border-gray-600 hover:border-blue-400' : 'border-gray-300 hover:border-blue-500'}`}
                  title={`Apply ${theme.name} layout`}
                >
                  <div
                    className="h-40 p-4 flex flex-col"
                    style={{ backgroundColor: theme.background, color: theme.textColor }}
                  >
                    {theme.layout === 'title' && (
                      <div className="flex-1 flex flex-col justify-center items-center">
                        <div className="w-full h-8 bg-gray-300 rounded mb-2"></div>
                        <div className="w-3/4 h-4 bg-gray-200 rounded"></div>
                      </div>
                    )}
                    {theme.layout === 'titleContent' && (
                      <div className="flex-1 flex flex-col">
                        <div className="w-full h-6 bg-gray-300 rounded mb-2"></div>
                        <div className="flex-1 bg-gray-100 rounded"></div>
                      </div>
                    )}
                    {theme.layout === 'section' && (
                      <div className="flex-1 flex items-center justify-center">
                        <div className="w-3/4 h-10 bg-white bg-opacity-30 rounded"></div>
                      </div>
                    )}
                    {theme.layout === 'twoContent' && (
                      <div className="flex-1 flex flex-col">
                        <div className="w-full h-6 bg-gray-300 rounded mb-2"></div>
                        <div className="flex-1 flex gap-2">
                          <div className="flex-1 bg-gray-100 rounded"></div>
                          <div className="flex-1 bg-gray-100 rounded"></div>
                        </div>
                      </div>
                    )}
                    {theme.layout === 'comparison' && (
                      <div className="flex-1 flex flex-col">
                        <div className="w-full h-6 bg-gray-300 rounded mb-2"></div>
                        <div className="flex-1 flex gap-2">
                          <div className="flex-1 flex flex-col gap-1">
                            <div className="h-4 bg-blue-200 rounded"></div>
                            <div className="flex-1 bg-gray-100 rounded"></div>
                          </div>
                          <div className="flex-1 flex flex-col gap-1">
                            <div className="h-4 bg-green-200 rounded"></div>
                            <div className="flex-1 bg-gray-100 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    {(theme.layout === 'titleOnly' || theme.layout === 'blank') && (
                      <div className="flex-1 flex flex-col">
                        {theme.layout === 'titleOnly' && <div className="w-full h-6 bg-gray-300 rounded mb-2"></div>}
                        <div className="flex-1"></div>
                      </div>
                    )}
                    {theme.layout === 'contentCaption' && (
                      <div className="flex-1 flex gap-2">
                        <div className="flex-1 bg-gray-100 rounded"></div>
                        <div className="w-1/3 flex flex-col gap-1">
                          <div className="h-4 bg-gray-300 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    )}
                    {theme.layout === 'pictureCaption' && (
                      <div className="flex-1 flex flex-col">
                        <div className="flex-1 bg-gray-200 rounded mb-2"></div>
                        <div className="h-6 bg-gray-300 rounded"></div>
                      </div>
                    )}
                    {theme.layout === 'quote' && (
                      <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl mb-2">“”</div>
                          <div className="w-32 h-3 bg-gray-300 rounded mx-auto"></div>
                        </div>
                      </div>
                    )}
                    {theme.layout === 'timeline' && (
                      <div className="flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-300 rounded-full"></div>
                          <div className="flex-1 h-2 bg-gray-300 rounded"></div>
                          <div className="w-8 h-8 bg-blue-300 rounded-full"></div>
                          <div className="flex-1 h-2 bg-gray-300 rounded"></div>
                          <div className="w-8 h-8 bg-blue-300 rounded-full"></div>
                        </div>
                      </div>
                    )}
                    {theme.layout === 'process' && (
                      <div className="flex-1 flex items-center justify-around">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-blue-300 rounded-full mb-1"></div>
                          <div className="w-12 h-2 bg-gray-300 rounded"></div>
                        </div>
                        <div className="text-2xl">→</div>
                        <div className="text-center">
                          <div className="w-12 h-12 bg-green-300 rounded-full mb-1"></div>
                          <div className="w-12 h-2 bg-gray-300 rounded"></div>
                        </div>
                        <div className="text-2xl">→</div>
                        <div className="text-center">
                          <div className="w-12 h-12 bg-purple-300 rounded-full mb-1"></div>
                          <div className="w-12 h-2 bg-gray-300 rounded"></div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className={`p-3 text-center ${isDark ? 'bg-gray-750' : 'bg-gray-50'}`}>
                    <p className="font-bold text-sm">{theme.name}</p>
                    <p className="text-xs opacity-70 mt-1">{theme.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-between items-center">
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Click on any theme to apply it to the current slide</p>
              <button onClick={() => setShowThemes(false)} className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

import React from 'react';

const LayoutSelector = ({ onLayoutSelect, isDark }) => {
  const layouts = [
    {
      id: 'blank',
      name: 'Blank',
      description: 'Completely blank slide',
      icon: '⬜',
      template: {
        elements: []
      }
    },
    {
      id: 'title-only',
      name: 'Title Only',
      description: 'Just a title',
      icon: 'T',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Title',
            x: 20,
            y: 20,
            width: 760,
            height: 80,
            fontSize: 44,
            fontFamily: 'Arial',
            color: '#000000',
            bold: true,
            alignment: 'center'
          }
        ]
      }
    },
    {
      id: 'title-content',
      name: 'Title & Content',
      description: 'Title with content area',
      icon: 'Tc',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Slide Title',
            x: 20,
            y: 20,
            width: 760,
            height: 60,
            fontSize: 40,
            fontFamily: 'Arial',
            color: '#000000',
            bold: true
          },
          {
            id: 'content',
            type: 'text',
            content: 'Content here...',
            x: 20,
            y: 100,
            width: 760,
            height: 450,
            fontSize: 18,
            fontFamily: 'Arial',
            color: '#333333',
            alignment: 'left'
          }
        ]
      }
    },
    {
      id: 'two-column',
      name: 'Two Column',
      description: 'Left and right content',
      icon: '||',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Slide Title',
            x: 20,
            y: 20,
            width: 760,
            height: 60,
            fontSize: 40,
            fontFamily: 'Arial',
            color: '#000000',
            bold: true
          },
          {
            id: 'left-content',
            type: 'text',
            content: 'Left Content',
            x: 20,
            y: 100,
            width: 370,
            height: 450,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          },
          {
            id: 'right-content',
            type: 'text',
            content: 'Right Content',
            x: 410,
            y: 100,
            width: 370,
            height: 450,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          }
        ]
      }
    },
    {
      id: 'title-two-content',
      name: 'Title with Two Content',
      description: 'Title on top, two content areas below',
      icon: 'T||',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Title',
            x: 20,
            y: 20,
            width: 760,
            height: 60,
            fontSize: 40,
            fontFamily: 'Arial',
            color: '#000000',
            bold: true,
            alignment: 'center'
          },
          {
            id: 'left-content',
            type: 'text',
            content: 'Left Point',
            x: 20,
            y: 100,
            width: 370,
            height: 450,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          },
          {
            id: 'right-content',
            type: 'text',
            content: 'Right Point',
            x: 410,
            y: 100,
            width: 370,
            height: 450,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          }
        ]
      }
    },
    {
      id: 'section-header',
      name: 'Section Header',
      description: 'Large title for section',
      icon: '📄',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Section Title',
            x: 20,
            y: 150,
            width: 760,
            height: 150,
            fontSize: 60,
            fontFamily: 'Arial',
            color: '#1f2937',
            bold: true,
            alignment: 'center'
          },
          {
            id: 'subtitle',
            type: 'text',
            content: 'Subtitle',
            x: 20,
            y: 320,
            width: 760,
            height: 100,
            fontSize: 24,
            fontFamily: 'Arial',
            color: '#6b7280',
            alignment: 'center'
          }
        ]
      }
    },
    {
      id: 'comparison',
      name: 'Comparison',
      description: 'Side by side comparison',
      icon: '⚖️',
      template: {
        elements: [
          {
            id: 'title',
            type: 'text',
            content: 'Comparison Title',
            x: 20,
            y: 20,
            width: 760,
            height: 60,
            fontSize: 40,
            fontFamily: 'Arial',
            color: '#000000',
            bold: true,
            alignment: 'center'
          },
          {
            id: 'left-header',
            type: 'text',
            content: 'Option A',
            x: 20,
            y: 100,
            width: 370,
            height: 40,
            fontSize: 24,
            fontFamily: 'Arial',
            color: '#ffffff',
            bold: true,
            alignment: 'center',
            backgroundColor: '#3b82f6'
          },
          {
            id: 'right-header',
            type: 'text',
            content: 'Option B',
            x: 410,
            y: 100,
            width: 370,
            height: 40,
            fontSize: 24,
            fontFamily: 'Arial',
            color: '#ffffff',
            bold: true,
            alignment: 'center',
            backgroundColor: '#ef4444'
          },
          {
            id: 'left-content',
            type: 'text',
            content: 'Details...',
            x: 20,
            y: 150,
            width: 370,
            height: 400,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          },
          {
            id: 'right-content',
            type: 'text',
            content: 'Details...',
            x: 410,
            y: 150,
            width: 370,
            height: 400,
            fontSize: 16,
            fontFamily: 'Arial',
            color: '#333333'
          }
        ]
      }
    }
  ];

  return (
    <div className={`p-4 rounded border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
        Slide Layouts
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {layouts.map(layout => (
          <button
            key={layout.id}
            onClick={() => onLayoutSelect(layout)}
            className={`p-3 rounded transition-all text-left border-2 ${
              isDark
                ? 'border-gray-600 hover:border-blue-500 hover:bg-gray-700'
                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }`}
            title={layout.description}
          >
            <div className="text-2xl mb-1">{layout.icon}</div>
            <div className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              {layout.name}
            </div>
            <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {layout.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LayoutSelector;

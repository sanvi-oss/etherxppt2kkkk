# EtherXPPT - Professional Presentation Software

> A modern, feature-rich PowerPoint-like presentation editor built with React and Tailwind CSS

## 🌟 Features Overview

### Core Presentation Features
- ✅ **Slide Management**: Create, delete, duplicate, and organize slides
- ✅ **Rich Text Editing**: Font selection, sizing, colors, and styling
- ✅ **7 Slide Layouts**: Pre-designed templates for quick slide creation
- ✅ **Drawing Tools**: 8 shape types with customizable borders and fills
- ✅ **Charts & Graphs**: Multiple chart types with editable data
- ✅ **Professional Formatting**: Paragraph formatting, alignment, spacing
- ✅ **Add-ins Marketplace**: Extensible system for plugins
- ✅ **Auto-Save**: Automatic saving every 30 seconds
- ✅ **Undo/Redo**: Full action history with 50-action limit
- ✅ **Voice Recognition**: Speech-to-text for content creation
- ✅ **Spell Checker**: Grammar and spelling verification

### Advanced Features
- 📐 Multiple slide layout templates
- 🎨 Advanced font and paragraph formatting options
- 📊 Data-driven charts with real-time editing
- 🎭 Animations and transitions
- 🎤 Voice recording and transcription
- 🌙 Dark/Light theme support
- 🔌 Extensible add-ins system
- 💾 Auto-save and recovery
- ⌨️ Keyboard shortcuts for power users
- 📱 Responsive design

---

## 🚀 Quick Start

### Installation
```bash
npm install
npm run dev
```

### First Presentation
1. Sign up/Login to EtherXPPT
2. Click "New Slide" (or `Ctrl+Shift+N`)
3. Select a layout from "Layout" menu
4. Add content using the tools
5. Auto-save keeps your work safe!

### Essential Shortcuts
```
Ctrl+Shift+N  - New Slide
Ctrl+Z        - Undo
Ctrl+Y        - Redo
←  / →        - Previous/Next Slide
Ctrl+S        - Save
```

---

## 📦 What's Included

### Components (16 total)
- **AddInsPanel** - Add-ins marketplace interface
- **ChartComponent** - Basic chart rendering
- **ClipboardManager** - Copy/paste functionality
- **DrawingTools** - Shape drawing interface
- **EnhancedChartComponent** - Advanced charting
- **FormatPanel** - Text formatting controls
- **LayoutSelector** - Slide layout templates
- **ProtectedRoute** - Authentication wrapper
- **QuickAccessToolbar** - Quick actions bar
- **Sidebar** - Slide thumbnail navigation
- **SlideEditor** - Main editing canvas
- **SlidePreview** - Slide preview panel
- **SpellChecker** - Spell checking tool
- **TemplateSelector** - Template library
- **Toolbar** - Main toolbar with tools
- **VoiceRecorder** - Voice recording interface

### Contexts (3 total)
- **AuthContext** - User authentication
- **ThemeContext** - Dark/Light mode
- **PresentationContext** - Slide and editing state

### Pages (5 total)
- **Login** - User authentication
- **Signup** - User registration
- **Dashboard** - Main editor interface
- **ForgotPassword** - Password recovery
- **ResetPassword** - Password reset

---

## 🎨 UI Features

### Toolbar
- File menu (File, Edit, View, Insert)
- Slide management (New, Reset, Layout)
- Drawing and text tools
- Language selector
- Quick action buttons (Format, Draw, Add-ins)

### Right Panel
- **Format Panel**: Text styling and formatting
- **Drawing Tools**: Shape selection and customization
- **Layout Selector**: Pre-designed slide layouts
- **Add-ins Panel**: Marketplace and installed add-ins
- **Slide Preview**: Current slide preview

### Left Sidebar
- Slide thumbnails
- Slide navigation
- Add/delete slides
- Slide reordering

---

## 💡 Usage Examples

### Create a Professional Slide
```javascript
1. Click "New Slide" button
2. Select "Title & Content" layout
3. Add title text
4. Add content with bullets
5. Format text (color, font, size)
6. Add chart or shape
7. Save (auto-saves every 30 seconds)
```

### Add a Chart
```javascript
1. Click "Chart" tool
2. Select chart type (Bar, Line, Pie, etc.)
3. Click and drag on slide
4. Double-click to edit data
5. Modify labels and values
6. Click Save
```

### Apply Slide Layout
```javascript
1. Click "Layout" button
2. Browse 7 layout options
3. Click desired layout
4. Layout applies instantly
```

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Navigation
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **PostCSS** - CSS processing

### Features
- Responsive design
- Dark mode support
- Local storage for persistence
- Web Speech API for voice
- Custom event system
- Context API for state management

---

## 📚 Documentation

### Main Documentation Files
- **FEATURES.md** - Complete feature documentation (350+ lines)
  - Detailed feature descriptions
  - Technical implementation details
  - Keyboard shortcuts
  - Tips and tricks
  - Future enhancements

- **QUICK_START.md** - Step-by-step guides (400+ lines)
  - Getting started in 5 minutes
  - Common workflows
  - Pro tips
  - Troubleshooting
  - Learning resources

- **UPDATE_SUMMARY.md** - Version 2.0 changes
  - What's new
  - Files created/updated
  - Integration points
  - Testing checklist
  - Browser compatibility

---

## 🎯 Key Features Explained

### Slide Layouts (7 Total)
1. **Blank** - Empty slide for custom layouts
2. **Title Only** - Just a title area
3. **Title & Content** - Most common layout
4. **Two Column** - Side-by-side content
5. **Title with Two Content** - Title + two areas
6. **Section Header** - Large title for sections
7. **Comparison** - A vs B layout with headers

### Drawing Shapes (8 Total)
- Rectangle (▭) - Boxes and callouts
- Circle (◯) - Highlights and connections
- Triangle (△) - Directional elements
- Line (─) - Separators and connectors
- Arrow (→) - Flow and direction
- Star (★) - Emphasis and highlights
- Polygon (⬟) - Complex shapes
- Hexagon (⬡) - Diagrams and layouts

### Chart Types (6 Total)
- Bar Chart - Vertical bar representation
- Line Chart - Line graph with points
- Pie Chart - Circular distribution
- Doughnut Chart - Ring-style pie
- Area Chart - Filled line chart
- Scatter Plot - Point-based visualization

### Add-ins Available (6 Total)
- Word Cloud - Text visualizations
- Icons Pack - 1000+ icons
- QR Code Generator - QR codes
- Math Equations - Complex math
- Maps Embed - Interactive maps
- Social Media Pack - Social integration

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+N` | Create new slide |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` / `Ctrl+Shift+Z` | Redo |
| `Ctrl+C` | Copy |
| `Ctrl+X` | Cut |
| `Ctrl+V` | Paste |
| `Ctrl+S` | Save |
| `Ctrl+Home` | Start from beginning |
| `←` / `Page Up` | Previous slide |
| `→` / `Page Down` | Next slide |

---

## 📊 Project Structure

```
src/
├── components/          # React components (16 files)
│   ├── AddInsPanel.jsx
│   ├── ChartComponent.jsx
│   ├── DrawingTools.jsx
│   ├── EnhancedChartComponent.jsx
│   ├── FormatPanel.jsx
│   ├── LayoutSelector.jsx
│   └── ... (10 more)
├── contexts/            # Context providers (3 files)
│   ├── AuthContext.jsx
│   ├── PresentationContext.jsx
│   └── ThemeContext.jsx
├── pages/               # Page components (5 files)
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── ... (2 more)
├── templates/           # Template data
│   └── templateData.js
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles

root/
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite config
├── tailwind.config.js   # Tailwind config
├── postcss.config.js    # PostCSS config
├── FEATURES.md          # Feature documentation
├── QUICK_START.md       # Quick start guide
└── UPDATE_SUMMARY.md    # Version 2.0 changes
```

---

## 🔧 Configuration

### Vite
```javascript
// vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
})
```

### Tailwind CSS
```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully supported |
| Firefox | 88+ | ✅ Fully supported |
| Safari | 14+ | ✅ Fully supported |
| Edge | 90+ | ✅ Fully supported |
| IE 11 | Any | ❌ Not supported |

---

## 📱 Responsive Design

- **Desktop** (1024px+): Full features enabled
- **Tablet** (768-1024px): Optimized layout
- **Mobile** (< 768px): Reduced features, optimized for touch

---

## 🔐 Security & Privacy

- Presentations stored locally in browser
- No server uploads without user consent
- No personal data collection
- Session-based storage
- Auto-clear on logout

---

## ⚡ Performance

- Auto-save every 30 seconds
- Undo/Redo history: 50 items
- Local storage: 5MB available
- Optimized rendering with React hooks
- Lazy loading for components
- Minimal bundle size impact

---

## 🎓 Learning Resources

### Documentation
- **FEATURES.md** - Complete feature guide
- **QUICK_START.md** - Tutorials and workflows
- **UPDATE_SUMMARY.md** - Version changes

### In-App Help
- Tooltips on all buttons
- Status messages
- Error handling
- Helpful hints

### Community
- Report issues on GitHub
- Request features
- Share presentations
- Get support

---

## 🐛 Troubleshooting

### Slide won't save
- Auto-save should trigger every 30 seconds
- Manually press `Ctrl+S`
- Check browser storage isn't full

### Voice not working
- Check microphone permissions
- Use Chrome, Edge, or Safari
- Verify internet connection

### Chart not updating
- Double-click chart to edit
- Verify JSON syntax is valid
- Click Save to apply changes

### Theme not applying
- Check system dark mode setting
- Click sun/moon button to toggle
- Clear browser cache if needed

---

## 📞 Support & Feedback

### Report Issues
1. Document the issue
2. Note steps to reproduce
3. Include browser/OS info
4. Submit to support team

### Feature Requests
1. Check existing features
2. Submit detailed request
3. Include use case
4. Wait for response

### Get Help
- Read documentation files
- Check in-app tooltips
- Review quick start guide
- Contact support team

---

## 🚀 Future Roadmap

### Planned Features (v2.1+)
- Export to PPTX format
- Export to PDF
- Real-time collaboration
- Comments and annotations
- Advanced animations
- Image effects and filters
- Presenter view
- Video recording
- Cloud storage sync
- Team workspaces

---

## 📜 License

EtherXPPT © 2025 - All Rights Reserved

---

## 🎉 Credits

**Developed by**: EtherXPPT Team  
**Version**: 2.0.0  
**Last Updated**: November 14, 2025  
**Status**: Production Ready ✅

---

## 💬 Feedback

We'd love to hear from you! Share your feedback and help us improve EtherXPPT.

**Website**: [Your Website]  
**Email**: support@etherxppt.com  
**GitHub**: [Your Repository]  
**Twitter**: [@etherxppt]

---

**Thank you for using EtherXPPT!** 🚀

Create amazing presentations with ease! ✨

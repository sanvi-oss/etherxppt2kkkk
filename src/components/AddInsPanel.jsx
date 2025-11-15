import React, { useState } from 'react';

const AddInsPanel = ({ isDark, onAddInInstall }) => {
  const [installedAddIns, setInstalledAddIns] = useState([]);
  const [showMarketplace, setShowMarketplace] = useState(false);

  const availableAddIns = [
    {
      id: 'word-cloud',
      name: 'Word Cloud',
      description: 'Create word clouds from text',
      icon: '☁️',
      version: '1.0.0',
      author: 'EtherX Team'
    },
    {
      id: 'icons-pack',
      name: 'Icons Pack',
      description: 'Access to 1000+ icons',
      icon: '🎨',
      version: '2.1.0',
      author: 'Icon Masters'
    },
    {
      id: 'qr-generator',
      name: 'QR Code Generator',
      description: 'Generate QR codes for your slides',
      icon: '📱',
      version: '1.5.0',
      author: 'Tech Solutions'
    },
    {
      id: 'math-equations',
      name: 'Math Equations',
      description: 'Insert complex mathematical equations',
      icon: '∑',
      version: '1.8.0',
      author: 'Science Pack'
    },
    {
      id: 'maps-embed',
      name: 'Maps Embed',
      description: 'Embed interactive maps',
      icon: '🗺️',
      version: '1.3.0',
      author: 'Geo Tools'
    },
    {
      id: 'social-media',
      name: 'Social Media Pack',
      description: 'Insert social media feeds',
      icon: '📱',
      version: '2.0.0',
      author: 'Social Connect'
    }
  ];

  const handleInstallAddIn = (addIn) => {
    if (!installedAddIns.find(a => a.id === addIn.id)) {
      setInstalledAddIns([...installedAddIns, addIn]);
      onAddInInstall?.(addIn);
      
      // Show success message
      alert(`${addIn.name} installed successfully!`);
    }
  };

  const handleUninstallAddIn = (addInId) => {
    setInstalledAddIns(installedAddIns.filter(a => a.id !== addInId));
  };

  return (
    <div className={`p-4 rounded border space-y-4 max-h-96 overflow-y-auto ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
          Add-ins & Extensions
        </h3>
        <button
          onClick={() => setShowMarketplace(!showMarketplace)}
          className={`px-3 py-1 rounded text-sm transition-all ${
            isDark
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {showMarketplace ? 'My Add-ins' : 'Marketplace'}
        </button>
      </div>

      {showMarketplace ? (
        <div className="space-y-3">
          {availableAddIns.map(addIn => (
            <div
              key={addIn.id}
              className={`p-3 rounded border-2 ${
                isDark
                  ? 'border-gray-600 hover:border-blue-500'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2 flex-1">
                  <div className="text-2xl">{addIn.icon}</div>
                  <div className="flex-1">
                    <h4 className={`font-medium text-sm ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                      {addIn.name}
                    </h4>
                    <p className={`text-xs mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {addIn.description}
                    </p>
                    <div className={`text-xs flex gap-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      <span>v{addIn.version}</span>
                      <span>•</span>
                      <span>{addIn.author}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleInstallAddIn(addIn)}
                  disabled={installedAddIns.find(a => a.id === addIn.id)}
                  className={`px-2 py-1 rounded text-sm transition-all whitespace-nowrap ml-2 ${
                    installedAddIns.find(a => a.id === addIn.id)
                      ? isDark
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : isDark
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {installedAddIns.find(a => a.id === addIn.id) ? 'Installed' : 'Install'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {installedAddIns.length === 0 ? (
            <div className={`p-4 rounded text-center ${isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
              <p className="text-sm">No add-ins installed yet</p>
              <p className="text-xs mt-1">Visit the marketplace to discover and install add-ins</p>
            </div>
          ) : (
            installedAddIns.map(addIn => (
              <div
                key={addIn.id}
                className={`p-3 rounded border-l-4 border-blue-500 ${
                  isDark ? 'bg-gray-700' : 'bg-blue-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2">
                    <div className="text-xl">{addIn.icon}</div>
                    <div>
                      <h4 className={`font-medium text-sm ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                        {addIn.name}
                      </h4>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        v{addIn.version}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleUninstallAddIn(addIn.id)}
                    className={`px-2 py-1 rounded text-xs transition-all ${
                      isDark
                        ? 'text-red-400 hover:bg-red-600/20'
                        : 'text-red-600 hover:bg-red-100'
                    }`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Info Section */}
      <div className={`p-3 rounded text-xs ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-blue-50 text-blue-700'}`}>
        <p className="font-medium mb-1">💡 About Add-ins:</p>
        <ul className="space-y-1">
          <li>• Extend functionality with custom features</li>
          <li>• Install from our marketplace</li>
          <li>• Create custom add-ins with our SDK</li>
        </ul>
      </div>
    </div>
  );
};

export default AddInsPanel;

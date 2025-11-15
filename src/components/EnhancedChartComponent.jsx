import React, { useState } from 'react';

const EnhancedChartComponent = ({ type, data, width = 400, height = 300, onDataChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(data);

  // Simple chart rendering functions
  const renderBarChart = () => {
    if (!data || !data.datasets || !data.labels) return null;

    const maxValue = Math.max(...data.datasets[0].data);
    const barWidth = (width - 60) / data.labels.length;

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Y-axis */}
        <line x1="40" y1="20" x2="40" y2={height - 40} stroke="#666" strokeWidth="2" />
        
        {/* X-axis */}
        <line x1="40" y1={height - 40} x2={width - 10} y2={height - 40} stroke="#666" strokeWidth="2" />

        {/* Bars */}
        {data.datasets[0].data.map((value, idx) => {
          const barHeight = (value / maxValue) * (height - 80);
          const x = 40 + idx * barWidth + barWidth / 4;
          const y = height - 40 - barHeight;

          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width={barWidth / 2}
                height={barHeight}
                fill={data.datasets[0].backgroundColor[idx]}
                opacity="0.8"
              />
              <text
                x={x + barWidth / 4}
                y={height - 20}
                textAnchor="middle"
                fontSize="12"
                fill="#333"
              >
                {data.labels[idx]}
              </text>
              <text
                x={x + barWidth / 4}
                y={y - 5}
                textAnchor="middle"
                fontSize="11"
                fill="#333"
                fontWeight="bold"
              >
                {value}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderLineChart = () => {
    if (!data || !data.datasets || !data.labels) return null;

    const maxValue = Math.max(...data.datasets[0].data);
    const pointSpacing = (width - 60) / (data.labels.length - 1);

    const points = data.datasets[0].data.map((value, idx) => ({
      x: 40 + idx * pointSpacing,
      y: height - 40 - (value / maxValue) * (height - 80)
    }));

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Y-axis */}
        <line x1="40" y1="20" x2="40" y2={height - 40} stroke="#666" strokeWidth="2" />
        
        {/* X-axis */}
        <line x1="40" y1={height - 40} x2={width - 10} y2={height - 40} stroke="#666" strokeWidth="2" />

        {/* Line */}
        <path d={pathD} stroke={data.datasets[0].borderColor || '#36A2EB'} strokeWidth="2" fill="none" />

        {/* Points */}
        {points.map((point, idx) => (
          <g key={idx}>
            <circle cx={point.x} cy={point.y} r="4" fill={data.datasets[0].borderColor || '#36A2EB'} />
            <text
              x={point.x}
              y={height - 20}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
            >
              {data.labels[idx]}
            </text>
            <text
              x={point.x}
              y={point.y - 15}
              textAnchor="middle"
              fontSize="11"
              fill="#333"
              fontWeight="bold"
            >
              {data.datasets[0].data[idx]}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  const renderPieChart = () => {
    if (!data || !data.datasets) return null;

    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
    const radius = Math.min(width, height) / 2 - 40;
    const centerX = width / 2;
    const centerY = height / 2;

    let startAngle = 0;

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {data.datasets[0].data.map((value, idx) => {
          const sliceAngle = (value / total) * Math.PI * 2;
          const endAngle = startAngle + sliceAngle;

          const x1 = centerX + radius * Math.cos(startAngle);
          const y1 = centerY + radius * Math.sin(startAngle);
          const x2 = centerX + radius * Math.cos(endAngle);
          const y2 = centerY + radius * Math.sin(endAngle);

          const largeArc = sliceAngle > Math.PI ? 1 : 0;

          const path = `
            M ${centerX} ${centerY}
            L ${x1} ${y1}
            A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
            Z
          `;

          const result = (
            <g key={idx}>
              <path d={path} fill={data.datasets[0].backgroundColor[idx]} opacity="0.8" />
              <text
                x={centerX + (radius / 2) * Math.cos(startAngle + sliceAngle / 2)}
                y={centerY + (radius / 2) * Math.sin(startAngle + sliceAngle / 2)}
                textAnchor="middle"
                fontSize="12"
                fill="white"
                fontWeight="bold"
              >
                {Math.round((value / total) * 100)}%
              </text>
            </g>
          );

          startAngle = endAngle;
          return result;
        })}
      </svg>
    );
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return renderBarChart();
      case 'line':
        return renderLineChart();
      case 'pie':
      case 'doughnut':
        return renderPieChart();
      default:
        return renderBarChart();
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      {isEditing ? (
        <div className="space-y-2">
          <textarea
            value={JSON.stringify(editData, null, 2)}
            onChange={(e) => setEditData(JSON.parse(e.target.value))}
            className="w-full p-2 border rounded font-mono text-sm"
            rows="8"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                onDataChange?.(editData);
                setIsEditing(false);
              }}
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditData(data);
                setIsEditing(false);
              }}
              className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div
          className="cursor-pointer hover:opacity-80"
          onClick={() => setIsEditing(true)}
          title="Click to edit chart data"
        >
          {renderChart()}
        </div>
      )}
    </div>
  );
};

export default EnhancedChartComponent;

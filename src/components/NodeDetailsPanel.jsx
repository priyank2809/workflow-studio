import React from 'react';
import { X, Clock, Activity, FileText, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const NodeDetailsPanel = ({ node, onClose }) => {
  if (!node) return null;

  const { data } = node;

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Not started';
    return format(new Date(timestamp), 'MMM dd, yyyy HH:mm:ss');
  };

  return (
    <div className="node-details-panel">
      <div className="panel-header">
        <h3>Node Details</h3>
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close panel"
        >
          <X size={20} />
        </button>
      </div>

      <div className="panel-content">
        <div className="detail-section">
          <div className="detail-label">
            <Activity size={16} />
            <span>Node Name</span>
          </div>
          <div className="detail-value">{data.label}</div>
        </div>

        <div className="detail-section">
          <div className="detail-label">
            <TrendingUp size={16} />
            <span>Current Status</span>
          </div>
          <div className={`detail-value status-${data.status}`}>
            {data.status.toUpperCase()}
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-label">
            <Clock size={16} />
            <span>Last Updated</span>
          </div>
          <div className="detail-value">
            {formatTimestamp(data.timestamp)}
          </div>
        </div>

        {data.metrics && Object.keys(data.metrics).length > 0 && (
          <div className="detail-section">
            <div className="detail-label">
              <TrendingUp size={16} />
              <span>Metrics</span>
            </div>
            <div className="metrics-grid">
              {Object.entries(data.metrics).map(([key, value]) => (
                <div key={key} className="metric-card">
                  <div className="metric-key">{key}</div>
                  <div className="metric-value">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="detail-section">
          <div className="detail-label">
            <FileText size={16} />
            <span>Logs</span>
          </div>
          <div className="logs-container">
            <pre className="log-text">{data.logs || 'No logs available'}</pre>
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-label">
            <span>Node ID</span>
          </div>
          <div className="detail-value mono">{node.id}</div>
        </div>
      </div>
    </div>
  );
};

export default NodeDetailsPanel;
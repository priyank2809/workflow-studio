import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Clock, CheckCircle, XCircle, Loader } from 'lucide-react';

const statusConfig = {
  pending: {
    color: 'bg-slate-400',
    icon: Clock,
    textColor: 'text-slate-700',
    borderColor: 'border-slate-400'
  },
  running: {
    color: 'bg-blue-500',
    icon: Loader,
    textColor: 'text-blue-700',
    borderColor: 'border-blue-500',
    animate: true
  },
  completed: {
    color: 'bg-green-500',
    icon: CheckCircle,
    textColor: 'text-green-700',
    borderColor: 'border-green-500'
  },
  failed: {
    color: 'bg-red-500',
    icon: XCircle,
    textColor: 'text-red-700',
    borderColor: 'border-red-500'
  }
};

const CustomNode = memo(({ data, selected }) => {
  const config = statusConfig[data.status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <div
      className={`custom-node ${selected ? 'selected' : ''}`}
      style={{
        borderColor: selected ? '#6366f1' : '#e2e8f0',
        borderWidth: selected ? '3px' : '2px',
      }}
    >
      <Handle type="target" position={Position.Top} />
      
      <div className="node-header">
        <div className={`status-indicator ${config.color}`}>
          <Icon
            size={16}
            className={config.animate ? 'animate-spin' : ''}
            color="white"
          />
        </div>
        <span className="node-label">{data.label}</span>
      </div>

      <div className="node-body">
        <div className={`status-badge ${config.color} ${config.textColor}`}>
          {data.status.toUpperCase()}
        </div>
        {data.metrics && data.metrics.duration && (
          <div className="metric-item">
            <Clock size={14} />
            <span>{data.metrics.duration}</span>
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;
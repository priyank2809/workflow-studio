import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import WorkflowCanvas from './components/WorkflowCanvas';
import NodeDetailsPanel from './components/NodeDetailsPanel';
import { useWorkflowStore } from './store/workflowStore';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const nodes = useWorkflowStore((state) => state.nodes);

  const handleNodeClick = (nodeId) => {
    const node = nodes.find((n) => n.id === nodeId);
    setSelectedNode(node);
  };

  const handleClosePanel = () => {
    setSelectedNode(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-container">
        <header className="app-header">
          <h1>Workflow Studio - Real-Time DAG Visualization</h1>
          <div className="status-legend">
            <div className="legend-item">
              <span className="status-dot status-pending"></span>
              <span>Pending</span>
            </div>
            <div className="legend-item">
              <span className="status-dot status-running"></span>
              <span>Running</span>
            </div>
            <div className="legend-item">
              <span className="status-dot status-completed"></span>
              <span>Completed</span>
            </div>
            <div className="legend-item">
              <span className="status-dot status-failed"></span>
              <span>Failed</span>
            </div>
          </div>
        </header>

        <div className="workflow-container">
          <WorkflowCanvas onNodeClick={handleNodeClick} />
          {selectedNode && (
            <NodeDetailsPanel
              node={selectedNode}
              onClose={handleClosePanel}
            />
          )}
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;
import { create } from 'zustand';

const initialNodes = [
  {
    id: 'node-1',
    type: 'custom',
    position: { x: 250, y: 50 },
    data: {
      label: 'Data Validation',
      status: 'completed',
      timestamp: new Date().toISOString(),
      logs: 'Validated 1,245 records successfully',
      metrics: { duration: '2.3s', records: 1245 }
    }
  },
  {
    id: 'node-2',
    type: 'custom',
    position: { x: 100, y: 200 },
    data: {
      label: 'Transform Data',
      status: 'running',
      timestamp: new Date().toISOString(),
      logs: 'Processing batch 3 of 5...',
      metrics: { duration: '5.1s', progress: '60%' }
    }
  },
  {
    id: 'node-3',
    type: 'custom',
    position: { x: 400, y: 200 },
    data: {
      label: 'Quality Check',
      status: 'failed',
      timestamp: new Date().toISOString(),
      logs: 'Error: Validation threshold not met. Expected >95%, got 87%',
      metrics: { duration: '1.2s', failedChecks: 15 }
    }
  },
  {
    id: 'node-4',
    type: 'custom',
    position: { x: 250, y: 350 },
    data: {
      label: 'Load to Database',
      status: 'pending',
      timestamp: null,
      logs: 'Waiting for upstream tasks...',
      metrics: {}
    }
  },
  {
    id: 'node-5',
    type: 'custom',
    position: { x: 250, y: 500 },
    data: {
      label: 'Send Notifications',
      status: 'pending',
      timestamp: null,
      logs: 'Queued for execution',
      metrics: {}
    }
  }
];

const initialEdges = [
  { id: 'edge-1-2', source: 'node-1', target: 'node-2', animated: true },
  { id: 'edge-1-3', source: 'node-1', target: 'node-3', animated: true },
  { id: 'edge-2-4', source: 'node-2', target: 'node-4' },
  { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
  { id: 'edge-4-5', source: 'node-4', target: 'node-5' }
];

export const useWorkflowStore = create((set, get) => ({
  nodes: initialNodes,
  edges: initialEdges,
  isConnected: false,

  updateNodeStatus: (nodeId, status, logs, metrics) => {
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                status,
                timestamp: new Date().toISOString(),
                logs: logs || node.data.logs,
                metrics: metrics || node.data.metrics
              }
            }
          : node
      )
    }));
  },

  startSimulation: () => {
    const statuses = ['pending', 'running', 'completed', 'failed'];
    const updateInterval = setInterval(() => {
      const nodes = get().nodes;
      const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
      const currentStatusIndex = statuses.indexOf(randomNode.data.status);

      let nextStatus;
      if (Math.random() < 0.1) {
        nextStatus = 'failed';
      } else {
        nextStatus = statuses[Math.min(currentStatusIndex + 1, statuses.length - 1)];
      }

      const logs = {
        pending: 'Waiting in queue...',
        running: `Processing... ${Math.floor(Math.random() * 100)}% complete`,
        completed: 'Successfully completed all operations',
        failed: `Error: ${['Timeout', 'Connection failed', 'Validation error'][Math.floor(Math.random() * 3)]}`
      };

      get().updateNodeStatus(
        randomNode.id,
        nextStatus,
        logs[nextStatus],
        { duration: `${(Math.random() * 10).toFixed(1)}s` }
      );
    }, 3000);

    return () => clearInterval(updateInterval);
  },

  setConnected: (status) => set({ isConnected: status }),

  batchUpdateNodes: (updates) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        const update = updates.find((u) => u.id === node.id);
        return update
          ? {
              ...node,
              data: {
                ...node.data,
                ...update.data,
                timestamp: new Date().toISOString()
              }
            }
          : node;
      })
    }));
  }
}));
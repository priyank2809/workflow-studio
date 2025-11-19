import React, { useCallback, useEffect, useMemo } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';
import { useWorkflowStore } from '../store/workflowStore';

const nodeTypes = {
  custom: CustomNode,
};

const WorkflowCanvas = ({ onNodeClick }) => {
  const storeNodes = useWorkflowStore((state) => state.nodes);
  const storeEdges = useWorkflowStore((state) => state.edges);
  const startSimulation = useWorkflowStore((state) => state.startSimulation);

  const [nodes, setNodes, onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges);

  useEffect(() => {
    setNodes(storeNodes);
  }, [storeNodes, setNodes]);

  useEffect(() => {
    setEdges(storeEdges);
  }, [storeEdges, setEdges]);

  useEffect(() => {
    const cleanup = startSimulation();
    return cleanup;
  }, [startSimulation]);

  const handleNodeClick = useCallback(
    (event, node) => {
      onNodeClick(node.id);
    },
    [onNodeClick]
  );

  const edgesWithStyle = useMemo(
    () =>
      edges.map((edge) => ({
        ...edge,
        animated: edge.animated || false,
        style: { stroke: '#64748b', strokeWidth: 2 },
      })),
    [edges]
  );

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edgesWithStyle}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const statusColors = {
              pending: '#94a3b8',
              running: '#3b82f6',
              completed: '#22c55e',
              failed: '#ef4444',
            };
            return statusColors[node.data.status] || '#6366f1';
          }}
          nodeStrokeWidth={3}
        />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export default WorkflowCanvas;
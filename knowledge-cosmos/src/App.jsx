// src/App.jsx
import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
  applyNodeChanges,
  Background,
  Controls,
  MiniMap
} from 'reactflow';
import 'reactflow/dist/style.css';

const defaultNodes = [
  {
    id: '1',
    position: { x: 250, y: 100 },
    data: { label: '我的第一个技能节点' },
  }
];

export default function App() {
  const [nodes, setNodes] = useState(() => {
    const raw = localStorage.getItem('kc_nodes');
    return raw ? JSON.parse(raw) : defaultNodes;
  });

  useEffect(() => {
    localStorage.setItem('kc_nodes', JSON.stringify(nodes));
  }, [nodes]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow nodes={nodes} onNodesChange={onNodesChange}>
        <Background />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}


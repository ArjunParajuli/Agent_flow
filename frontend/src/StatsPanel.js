// StatsPanel.js
// Live pipeline statistics panel

import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { useMemo } from 'react';

// Check if graph is a DAG using DFS
const checkIsDAG = (nodes, edges) => {
    if (nodes.length === 0) return true;

    const nodeIds = new Set(nodes.map(n => n.id));
    const adjacency = {};
    nodeIds.forEach(id => adjacency[id] = []);

    edges.forEach(edge => {
        if (nodeIds.has(edge.source) && nodeIds.has(edge.target)) {
            adjacency[edge.source].push(edge.target);
        }
    });

    const visited = new Set();
    const recStack = new Set();

    const hasCycle = (node) => {
        visited.add(node);
        recStack.add(node);

        for (const neighbor of adjacency[node] || []) {
            if (!visited.has(neighbor)) {
                if (hasCycle(neighbor)) return true;
            } else if (recStack.has(neighbor)) {
                return true;
            }
        }

        recStack.delete(node);
        return false;
    };

    for (const nodeId of nodeIds) {
        if (!visited.has(nodeId)) {
            if (hasCycle(nodeId)) return false;
        }
    }

    return true;
};

// Count disconnected nodes
const getDisconnectedCount = (nodes, edges) => {
    const connectedNodes = new Set();
    edges.forEach(edge => {
        connectedNodes.add(edge.source);
        connectedNodes.add(edge.target);
    });
    return nodes.filter(n => !connectedNodes.has(n.id)).length;
};

export const StatsPanel = () => {
    const { nodes, edges } = useStore(
        (state) => ({ nodes: state.nodes, edges: state.edges }),
        shallow
    );

    const stats = useMemo(() => ({
        nodeCount: nodes.length,
        edgeCount: edges.length,
        isDAG: checkIsDAG(nodes, edges),
        disconnected: getDisconnectedCount(nodes, edges),
    }), [nodes, edges]);

    return (
        <div className="stats-panel">
            <div className="stats-panel-title">📈 Pipeline Stats</div>
            <div className="stats-panel-items">
                <div className="stats-panel-item">
                    <span className="stats-panel-icon">📊</span>
                    <span className="stats-panel-value">{stats.nodeCount}</span>
                    <span className="stats-panel-label">Nodes</span>
                </div>
                <div className="stats-panel-item">
                    <span className="stats-panel-icon">🔗</span>
                    <span className="stats-panel-value">{stats.edgeCount}</span>
                    <span className="stats-panel-label">Edges</span>
                </div>
                <div className={`stats-panel-item ${stats.isDAG ? 'success' : 'warning'}`}>
                    <span className="stats-panel-icon">{stats.isDAG ? '✅' : '⚠️'}</span>
                    <span className="stats-panel-value">{stats.isDAG ? 'Valid' : 'Cycles'}</span>
                    <span className="stats-panel-label">DAG</span>
                </div>
                {stats.disconnected > 0 && (
                    <div className="stats-panel-item warning">
                        <span className="stats-panel-icon">⚡</span>
                        <span className="stats-panel-value">{stats.disconnected}</span>
                        <span className="stats-panel-label">Floating</span>
                    </div>
                )}
            </div>
        </div>
    );
};

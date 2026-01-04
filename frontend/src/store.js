// store.js
// Zustand store with undo/redo support

import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

// History management for undo/redo
const MAX_HISTORY = 50;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  // History for undo/redo
  history: [],
  historyIndex: -1,

  // Save current state to history
  saveToHistory: () => {
    const { nodes, edges, history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)) });

    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift();
    }

    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  // Undo action
  undo: () => {
    const { historyIndex, history } = get();
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1];
      set({
        nodes: prevState.nodes,
        edges: prevState.edges,
        historyIndex: historyIndex - 1,
      });
    }
  },

  // Redo action
  redo: () => {
    const { historyIndex, history } = get();
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      set({
        nodes: nextState.nodes,
        edges: nextState.edges,
        historyIndex: historyIndex + 1,
      });
    }
  },

  // Check if undo/redo are available
  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
    get().saveToHistory();
  },

  // Set all nodes (for import)
  setNodes: (nodes) => {
    set({ nodes });
    get().saveToHistory();
  },

  // Set all edges (for import)
  setEdges: (edges) => {
    set({ edges });
    get().saveToHistory();
  },

  onNodesChange: (changes) => {
    const hadRemove = changes.some(c => c.type === 'remove');
    set({ nodes: applyNodeChanges(changes, get().nodes) });
    if (hadRemove) get().saveToHistory();
  },

  onEdgesChange: (changes) => {
    const hadRemove = changes.some(c => c.type === 'remove');
    set({ edges: applyEdgeChanges(changes, get().edges) });
    if (hadRemove) get().saveToHistory();
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' }
        },
        get().edges
      ),
    });
    get().saveToHistory();
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }
        return node;
      }),
    });
  },
}));

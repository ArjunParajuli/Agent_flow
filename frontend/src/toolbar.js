// toolbar.js
// Node palette toolbar with search filter and undo/redo

import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import { useStore } from './store';
import { ExportImportButtons } from './ExportImport';

const nodeTypes = [
  { type: 'customInput', label: 'Input', emoji: '📥' },
  { type: 'llm', label: 'LLM', emoji: '🤖' },
  { type: 'customOutput', label: 'Output', emoji: '📤' },
  { type: 'text', label: 'Text', emoji: '📝' },
  { type: 'filter', label: 'Filter', emoji: '🔍' },
  { type: 'transform', label: 'Transform', emoji: '⚡' },
  { type: 'merge', label: 'Merge', emoji: '🔗' },
  { type: 'delay', label: 'Delay', emoji: '⏱️' },
  { type: 'condition', label: 'Condition', emoji: '🔀' },
];

export const PipelineToolbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { undo, redo, canUndo, canRedo } = useStore((state) => ({
    undo: state.undo,
    redo: state.redo,
    canUndo: state.canUndo,
    canRedo: state.canRedo,
  }));

  const filteredNodes = nodeTypes.filter(node =>
    node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    node.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="toolbar">
      <div className="toolbar-header">
        <h2 className="toolbar-title">🎨 Node Palette</h2>
        <div className="toolbar-actions">
          <div className="search-box">
            <span className="search-icon">🔎</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search nodes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="undo-redo-buttons">
            <button
              className="action-button"
              onClick={undo}
              disabled={!canUndo()}
              title="Undo (Ctrl+Z)"
            >
              ↩️
            </button>
            <button
              className="action-button"
              onClick={redo}
              disabled={!canRedo()}
              title="Redo (Ctrl+Y)"
            >
              ↪️
            </button>
          </div>
          <ExportImportButtons />
        </div>
      </div>
      <div className="toolbar-nodes">
        {filteredNodes.map(node => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            emoji={node.emoji}
          />
        ))}
        {filteredNodes.length === 0 && (
          <div className="no-results">No nodes found</div>
        )}
      </div>
    </div>
  );
};
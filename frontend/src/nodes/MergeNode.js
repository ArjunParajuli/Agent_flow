// MergeNode.js
// Merge node component

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const config = {
    title: '🔗 Merge',
    handles: [
      { type: 'target', id: 'input1', top: '25%' },
      { type: 'target', id: 'input2', top: '50%' },
      { type: 'target', id: 'input3', top: '75%' },
      { type: 'source', id: 'output' }
    ],
    content: (
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Combines multiple inputs into one output
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};
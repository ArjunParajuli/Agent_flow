// ConditionNode.js
// Condition node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'if > 0');

  const config = {
    title: '🔀 Condition',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'true', top: '40%' },
      { type: 'source', id: 'false', top: '75%' }
    ],
    content: (
      <input
        type="text"
        className="node-input"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        placeholder="if > 0"
        style={{ fontFamily: 'var(--font-mono)' }}
      />
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};
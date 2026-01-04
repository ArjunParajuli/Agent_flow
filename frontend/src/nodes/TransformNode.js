// TransformNode.js
// Transform node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  const config = {
    title: '⚡ Transform',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ],
    content: (
      <select
        className="node-select"
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="trim">Trim</option>
        <option value="reverse">Reverse</option>
      </select>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};

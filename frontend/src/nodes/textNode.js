// textNode.js
// Text node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const config = {
    title: '📝 Text',
    handles: [{ type: 'source', id: 'output' }],
    content: (
      <input
        type="text"
        className="node-input"
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        placeholder="Enter text..."
        style={{ fontFamily: 'var(--font-mono)' }}
      />
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};
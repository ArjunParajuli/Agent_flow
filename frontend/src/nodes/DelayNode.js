// DelayNode.js
// Delay node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [delayTime, setDelayTime] = useState(data?.delayTime || '1000');

  const config = {
    title: '⏱️ Delay',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ],
    content: (
      <div>
        <label className="node-label">Milliseconds:</label>
        <input
          type="number"
          className="node-input"
          value={delayTime}
          onChange={(e) => setDelayTime(e.target.value)}
        />
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};